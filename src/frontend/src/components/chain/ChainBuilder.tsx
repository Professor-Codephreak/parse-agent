import { Button } from "@/components/ui/button";
import { getToolByName } from "@/data/tools";
import { useChainTemplates } from "@/hooks/useChainTemplates";
import { cn } from "@/lib/utils";
import type { ChainStep, ParseStatus } from "@/types/parse";
import { BookOpen, Play, Plus, Save, Trash2 } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { ChainResults } from "./ChainResults";
import { ChainStepCard, type ChainStepData } from "./ChainStep";

// ── Simulated chain execution (mirrors Sandbox simulate logic) ────
function simulateParse(
  toolName: string,
  input: string,
  _params: Record<string, string>,
): { status: ParseStatus; output: string; durationMs: number } {
  const start = performance.now();
  if (!input.trim()) {
    return { status: "error", output: "Error: empty input", durationMs: 0 };
  }
  const tool = getToolByName(toolName);
  if (!tool) {
    return {
      status: "error",
      output: `Error: unknown tool '${toolName}'`,
      durationMs: 0,
    };
  }
  const matchedExample = tool.examples.find(
    (ex) => ex.input.trim() === input.trim(),
  );
  const output = matchedExample
    ? matchedExample.output
    : `[${toolName}] processed ${input.split("\n").length} line(s)\n${input}`;
  const durationMs = Math.round(performance.now() - start + Math.random() * 30);
  return { status: "ok", output, durationMs };
}

function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function makeDefaultStep(toolName = "awk"): ChainStepData {
  return { id: generateId(), tool: toolName, params: [] };
}

interface ChainBuilderProps {
  /** Initial input to use for first step */
  seedInput?: string;
}

export function ChainBuilder({ seedInput = "" }: ChainBuilderProps) {
  const [steps, setSteps] = useState<ChainStepData[]>([makeDefaultStep()]);
  const [running, setRunning] = useState(false);
  const [templateName, setTemplateName] = useState("");
  const [saveOpen, setSaveOpen] = useState(false);
  const [loadOpen, setLoadOpen] = useState(false);
  const [selectedTemplateId, setSelectedTemplateId] = useState("");
  const saveInputRef = useRef<HTMLInputElement>(null);

  const { templates, saveTemplate, deleteTemplate } = useChainTemplates();

  // ── Step mutations ─────────────────────────────────────────────
  const addStep = useCallback(() => {
    setSteps((prev) => [...prev, makeDefaultStep()]);
  }, []);

  const removeStep = useCallback((id: string) => {
    setSteps((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const setTool = useCallback((id: string, tool: string) => {
    setSteps((prev) =>
      prev.map((s) => (s.id === id ? { ...s, tool, params: [] } : s)),
    );
  }, []);

  const setParam = useCallback((id: string, name: string, value: string) => {
    setSteps((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        const existing = s.params.filter(([k]) => k !== name);
        return {
          ...s,
          params: [...existing, [name, value]] as [string, string][],
        };
      }),
    );
  }, []);

  const moveUp = useCallback((id: string) => {
    setSteps((prev) => {
      const idx = prev.findIndex((s) => s.id === id);
      if (idx <= 0) return prev;
      const next = [...prev];
      [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
      return next;
    });
  }, []);

  const moveDown = useCallback((id: string) => {
    setSteps((prev) => {
      const idx = prev.findIndex((s) => s.id === id);
      if (idx < 0 || idx >= prev.length - 1) return prev;
      const next = [...prev];
      [next[idx], next[idx + 1]] = [next[idx + 1], next[idx]];
      return next;
    });
  }, []);

  // ── Execute chain ──────────────────────────────────────────────
  const runChain = useCallback(() => {
    if (steps.length === 0) return;
    setRunning(true);
    // Clear previous results
    setSteps((prev) => prev.map((s) => ({ ...s, result: undefined })));

    setTimeout(
      () => {
        let currentInput = seedInput || "";
        const updatedSteps = steps.map((step) => {
          const paramsObj = Object.fromEntries(step.params);
          const r = simulateParse(step.tool, currentInput, paramsObj);
          if (r.status === "ok") currentInput = r.output;
          return { ...step, result: r };
        });
        setSteps(updatedSteps);
        setRunning(false);
      },
      150 + steps.length * 60,
    );
  }, [steps, seedInput]);

  // ── Templates ──────────────────────────────────────────────────
  const handleSave = useCallback(() => {
    if (!templateName.trim()) return;
    const chainSteps: ChainStep[] = steps.map((s) => ({
      tool: s.tool,
      input: seedInput,
      params: s.params,
    }));
    saveTemplate(templateName.trim(), chainSteps);
    setTemplateName("");
    setSaveOpen(false);
  }, [templateName, steps, seedInput, saveTemplate]);

  const handleLoadTemplate = useCallback(() => {
    const tpl = templates.find((t) => t.id === selectedTemplateId);
    if (!tpl) return;
    setSteps(
      tpl.steps.map((s) => ({
        id: generateId(),
        tool: s.tool,
        params: s.params,
      })),
    );
    setLoadOpen(false);
    setSelectedTemplateId("");
  }, [templates, selectedTemplateId]);

  return (
    <div className="flex flex-col h-full" data-ocid="chain.builder.panel">
      {/* Chain toolbar */}
      <div className="border-b border-border bg-card px-3 py-2 flex items-center gap-2 shrink-0">
        <span className="text-[10px] font-mono text-muted-foreground">
          <span className="text-accent">⛓</span> chain:
        </span>

        {/* Pipe notation label */}
        <div className="flex items-center gap-1 flex-1 min-w-0 overflow-hidden">
          {steps.map((s, i) => (
            <span key={s.id} className="flex items-center gap-1 shrink-0">
              <span className="text-[10px] font-mono text-accent/80">
                {s.tool}
              </span>
              {i < steps.length - 1 && (
                <span className="text-[10px] font-mono text-muted-foreground/50">
                  →
                </span>
              )}
            </span>
          ))}
        </div>

        {/* Template controls */}
        <div className="flex gap-1 shrink-0">
          {templates.length > 0 && (
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setLoadOpen((v) => !v);
                  setSaveOpen(false);
                }}
                className={cn(
                  "flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono rounded border transition-colors",
                  loadOpen
                    ? "border-accent/40 text-accent bg-accent/5"
                    : "border-border text-muted-foreground hover:text-foreground",
                )}
                data-ocid="chain.load_template_button"
              >
                <BookOpen size={10} />
                LOAD
              </button>
              {loadOpen && (
                <div className="absolute top-full right-0 mt-1 w-56 bg-popover border border-border rounded shadow-lg z-20 p-2 flex flex-col gap-1">
                  <select
                    value={selectedTemplateId}
                    onChange={(e) => setSelectedTemplateId(e.target.value)}
                    className="bg-background border border-border rounded text-xs font-mono text-foreground px-2 py-1 focus:outline-none focus:border-accent w-full"
                    data-ocid="chain.template_select"
                  >
                    <option value="">-- select template --</option>
                    {templates.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                  <div className="flex gap-1">
                    <Button
                      size="sm"
                      onClick={handleLoadTemplate}
                      disabled={!selectedTemplateId}
                      className="flex-1 h-6 text-[10px] font-mono"
                      data-ocid="chain.load_template_confirm_button"
                    >
                      Load
                    </Button>
                    {selectedTemplateId && (
                      <button
                        type="button"
                        onClick={() => {
                          deleteTemplate(selectedTemplateId);
                          setSelectedTemplateId("");
                        }}
                        className="p-1 text-muted-foreground hover:text-destructive transition-colors"
                        aria-label="Delete template"
                        data-ocid="chain.delete_template_button"
                      >
                        <Trash2 size={10} />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setSaveOpen((v) => !v);
                setLoadOpen(false);
                setTimeout(() => saveInputRef.current?.focus(), 50);
              }}
              className={cn(
                "flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono rounded border transition-colors",
                saveOpen
                  ? "border-accent/40 text-accent bg-accent/5"
                  : "border-border text-muted-foreground hover:text-foreground",
              )}
              data-ocid="chain.save_template_button"
            >
              <Save size={10} />
              SAVE
            </button>
            {saveOpen && (
              <div className="absolute top-full right-0 mt-1 w-52 bg-popover border border-border rounded shadow-lg z-20 p-2 flex gap-1">
                <input
                  ref={saveInputRef}
                  type="text"
                  value={templateName}
                  onChange={(e) => setTemplateName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSave()}
                  placeholder="Template name…"
                  className="flex-1 bg-background border border-border rounded text-xs font-mono text-foreground px-2 py-0.5 focus:outline-none focus:border-accent"
                  data-ocid="chain.template_name_input"
                />
                <Button
                  size="sm"
                  onClick={handleSave}
                  disabled={!templateName.trim()}
                  className="h-6 text-[10px] font-mono px-2"
                  data-ocid="chain.save_template_confirm_button"
                >
                  OK
                </Button>
              </div>
            )}
          </div>

          <Button
            size="sm"
            variant="outline"
            onClick={addStep}
            className="h-7 text-xs font-mono gap-1"
            data-ocid="chain.add_step_button"
          >
            <Plus size={12} />
            ADD STEP
          </Button>

          <Button
            size="sm"
            onClick={runChain}
            disabled={running || steps.length === 0}
            className="h-7 text-xs font-mono gap-1"
            data-ocid="chain.run_button"
          >
            <Play size={12} />
            {running ? "running..." : "RUN CHAIN"}
          </Button>
        </div>
      </div>

      {/* Split: steps editor | results */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* Steps editor (left) */}
        <div className="flex flex-col w-1/2 border-r border-border overflow-y-auto">
          <div className="px-3 py-1.5 border-b border-border bg-card shrink-0">
            <span className="text-[10px] font-mono text-muted-foreground">
              STEPS ({steps.length})
            </span>
          </div>

          <div className="flex flex-col gap-2 p-3">
            {steps.map((step, i) => (
              <div key={step.id}>
                <ChainStepCard
                  step={step}
                  index={i}
                  total={steps.length}
                  onToolChange={setTool}
                  onParamChange={setParam}
                  onRemove={removeStep}
                  onMoveUp={moveUp}
                  onMoveDown={moveDown}
                />
                {/* Pipe connector between steps */}
                {i < steps.length - 1 && (
                  <div className="flex items-center gap-2 px-3 py-1">
                    <div className="flex-1 h-px border-t border-dashed border-accent/20" />
                    <span className="text-[9px] font-mono text-accent/50">
                      stdout →
                    </span>
                    <div className="flex-1 h-px border-t border-dashed border-accent/20" />
                  </div>
                )}
              </div>
            ))}

            {steps.length === 0 && (
              <div
                className="flex flex-col items-center justify-center py-8 text-muted-foreground gap-2"
                data-ocid="chain.steps.empty_state"
              >
                <span className="text-xs font-mono text-muted-foreground/50">
                  {"// no steps yet"}
                </span>
                <button
                  type="button"
                  onClick={addStep}
                  className="text-xs font-mono text-accent hover:underline"
                  data-ocid="chain.add_first_step_button"
                >
                  + add first step
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Results (right) */}
        <div className="flex flex-col w-1/2 min-h-0">
          <div className="px-3 py-1.5 border-b border-border bg-card shrink-0 flex items-center gap-2">
            <span className="text-[10px] font-mono text-muted-foreground flex-1">
              RESULTS
            </span>
            {steps.some((s) => s.result) && (
              <span className="text-[10px] font-mono text-muted-foreground/50">
                {steps.filter((s) => s.result?.status === "ok").length}/
                {steps.length} ok
              </span>
            )}
          </div>
          <ChainResults steps={steps} running={running} />
        </div>
      </div>
    </div>
  );
}
