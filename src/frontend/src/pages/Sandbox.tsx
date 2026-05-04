import { ChainBuilder } from "@/components/chain/ChainBuilder";
import { InputPanel } from "@/components/sandbox/InputPanel";
import { OutputPanel } from "@/components/sandbox/OutputPanel";
import { ToolBar } from "@/components/sandbox/ToolBar";
import { ToolDocs } from "@/components/sandbox/ToolDocs";
import { useToolContext } from "@/context/ToolContext";
import { getToolByName } from "@/data/tools";
import { useParseHistory } from "@/hooks/useParseHistory";
import type { ParseStatus, RateLimitInfo } from "@/types/parse";
import { useCallback, useEffect, useRef, useState } from "react";

// ── Session ID ──────────────────────────────────────────────────────────────
function getSessionId(): string {
  const key = "parse_agent_session";
  let id = sessionStorage.getItem(key);
  if (!id) {
    id = `sess-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    sessionStorage.setItem(key, id);
  }
  return id;
}

// ── Simulated parse engine ───────────────────────────────────────────────────
function simulateParse(
  toolName: string,
  input: string,
  params: Record<string, string>,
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
    (ex) =>
      ex.input.trim() === input.trim() &&
      Object.entries(ex.params).every(([k, v]) => params[k] === v),
  );
  const output = matchedExample
    ? matchedExample.output
    : `[${toolName}] processed ${input.split("\n").length} line(s)\n${input}`;
  const durationMs = Math.round(performance.now() - start + Math.random() * 40);
  return { status: "ok", output, durationMs };
}

export default function Sandbox() {
  const { selectedTool, setSelectedTool } = useToolContext();
  const [input, setInput] = useState("");
  const [params, setParams] = useState<Record<string, string>>({});
  const [output, setOutput] = useState("");
  const [running, setRunning] = useState(false);
  const [runStatus, setRunStatus] = useState<ParseStatus | null>(null);
  const [durationMs, setDurationMs] = useState<number | null>(null);
  const [rateLimit, setRateLimit] = useState<RateLimitInfo>({
    remaining: 60,
    resetMs: Date.now() + 60_000,
  });
  const [mode, setMode] = useState<"single" | "chain">("single");
  const { addEntry } = useParseHistory();
  const sessionId = useRef(getSessionId());

  const tool = getToolByName(selectedTool);

  // Load first example when tool changes
  useEffect(() => {
    if (tool?.examples[0]) {
      setInput(tool.examples[0].input);
      setParams(tool.examples[0].params);
      setOutput("");
      setRunStatus(null);
      setDurationMs(null);
    }
  }, [tool]);

  const handleChangeParam = useCallback((name: string, value: string) => {
    setParams((p) => ({ ...p, [name]: value }));
  }, []);

  const handleLoadSample = useCallback(() => {
    if (tool?.examples[0]) {
      setInput(tool.examples[0].input);
      setParams(tool.examples[0].params);
    }
  }, [tool]);

  const handleLoadExample = useCallback(
    (exInput: string, exParams: Record<string, string>) => {
      setInput(exInput);
      setParams(exParams);
      setOutput("");
      setRunStatus(null);
      setDurationMs(null);
    },
    [],
  );

  const runParse = useCallback(() => {
    if (running) return;
    setRunning(true);
    setOutput("");
    setRunStatus(null);
    setDurationMs(null);
    setTimeout(
      () => {
        const result = simulateParse(selectedTool, input, params);
        setOutput(result.output);
        setRunStatus(result.status);
        setDurationMs(result.durationMs);
        setRunning(false);
        // Decrement simulated rate limit
        setRateLimit((prev) => ({
          ...prev,
          remaining: Math.max(0, prev.remaining - 1),
        }));
        addEntry({
          tool: selectedTool,
          inputPreview: input.slice(0, 60),
          status: result.status,
          durationMs: result.durationMs,
          output: result.output,
        });
        void sessionId.current;
      },
      80 + Math.random() * 120,
    );
  }, [running, selectedTool, input, params, addEntry]);

  // Keyboard shortcuts: Ctrl+Enter to execute, Ctrl+L to clear
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.ctrlKey && e.key === "Enter") {
        e.preventDefault();
        runParse();
      }
      if (e.ctrlKey && e.key === "l") {
        e.preventDefault();
        setInput("");
        setOutput("");
        setRunStatus(null);
        setDurationMs(null);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [runParse]);

  // Rate limit reset
  useEffect(() => {
    const timeout = setTimeout(
      () => {
        setRateLimit({ remaining: 60, resetMs: Date.now() + 60_000 });
      },
      Math.max(0, rateLimit.resetMs - Date.now()),
    );
    return () => clearTimeout(timeout);
  }, [rateLimit.resetMs]);

  const resetInSec = Math.ceil((rateLimit.resetMs - Date.now()) / 1000);

  return (
    <div className="flex flex-col h-full" data-ocid="sandbox.page">
      {/* Toolbar: tool selector + params + run */}
      <ToolBar
        selectedTool={selectedTool}
        onSelectTool={setSelectedTool}
        params={params}
        onChangeParam={handleChangeParam}
        running={running}
        onRun={runParse}
        mode={mode}
        onModeChange={setMode}
      />

      {/* Chain mode: full-height ChainBuilder */}
      {mode === "chain" ? (
        <ChainBuilder seedInput={input} />
      ) : (
        <>
          {/* Main area */}
          <div className="flex flex-1 min-h-0 overflow-hidden">
            <InputPanel
              tool={tool}
              value={input}
              onChange={setInput}
              onLoadSample={handleLoadSample}
              className="flex-1 min-w-0 border-r border-border"
            />
            <OutputPanel
              output={output}
              status={runStatus}
              running={running}
              toolName={selectedTool}
              durationMs={durationMs}
              className="flex-1 min-w-0"
            />
          </div>
          <ToolDocs tool={tool} onLoadExample={handleLoadExample} />
        </>
      )}

      {/* Status bar: rate limit */}
      <div className="h-5 bg-card border-t border-border flex items-center px-3 gap-3 text-[10px] font-mono text-muted-foreground shrink-0">
        <span
          className="flex items-center gap-1"
          data-ocid="sandbox.rate_limit"
        >
          <span
            className={
              rateLimit.remaining > 10
                ? "text-chart-5"
                : rateLimit.remaining > 3
                  ? "text-chart-4"
                  : "text-destructive"
            }
          >
            ●
          </span>
          rate: {rateLimit.remaining}/60 (resets in {resetInSec}s)
        </span>
        <span className="ml-auto text-muted-foreground/50">
          Ctrl+Enter: execute&nbsp;&nbsp;|&nbsp;&nbsp;Ctrl+L: clear
        </span>
      </div>
    </div>
  );
}
