import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TOOLS, TOOL_CATEGORIES } from "@/data/tools";
import { cn } from "@/lib/utils";
import type { ParamSchema, ToolInfo } from "@/types/parse";
import { ChevronDown, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

interface ToolBarProps {
  selectedTool: string;
  onSelectTool: (name: string) => void;
  params: Record<string, string>;
  onChangeParam: (name: string, value: string) => void;
  running: boolean;
  onRun: () => void;
  mode?: "single" | "chain";
  onModeChange?: (mode: "single" | "chain") => void;
}

function ParamField({
  param,
  value,
  onChange,
}: {
  param: ParamSchema;
  value: string;
  onChange: (v: string) => void;
}) {
  const base =
    "bg-background border border-border rounded text-xs font-mono text-foreground focus:outline-none focus:border-accent transition-colors";

  if (param.type === "select") {
    return (
      <select
        id={`param-${param.name}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(base, "px-2 py-0.5")}
        data-ocid={`toolbar.param.${param.name}`}
        title={param.description}
      >
        <option value="">--</option>
        {param.options?.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    );
  }
  if (param.type === "textarea") {
    return (
      <textarea
        id={`param-${param.name}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={param.placeholder}
        rows={2}
        className={cn(base, "px-2 py-1 resize-none w-48")}
        data-ocid={`toolbar.param.${param.name}`}
        title={param.description}
      />
    );
  }
  return (
    <input
      id={`param-${param.name}`}
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={param.placeholder}
      className={cn(base, "px-2 py-0.5 w-32")}
      data-ocid={`toolbar.param.${param.name}`}
      title={param.description}
    />
  );
}

function ToolDropdown({
  selected,
  onSelect,
  tool,
}: {
  selected: string;
  onSelect: (name: string) => void;
  tool: ToolInfo | undefined;
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) setTimeout(() => searchRef.current?.focus(), 50);
  }, [open]);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    }
    if (open) document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const normalizedSearch = search.toLowerCase();

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 bg-background border border-border rounded px-2 py-1 text-xs font-mono text-foreground hover:border-accent/50 transition-colors focus:outline-none focus:border-accent"
        data-ocid="toolbar.tool_selector"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        {tool && (
          <span
            className={cn(
              "w-1.5 h-1.5 rounded-full shrink-0",
              tool.runtime === "linux" ? "bg-chart-2" : "bg-chart-5",
            )}
          />
        )}
        <span className="font-bold text-accent">{selected}</span>
        <span className="text-muted-foreground/60 truncate max-w-36">
          — {tool?.description ?? ""}
        </span>
        <ChevronDown
          className={cn(
            "w-3 h-3 text-muted-foreground transition-transform",
            open && "rotate-180",
          )}
        />
      </button>

      {open && (
        <div className="absolute top-full left-0 z-50 mt-1 w-72 bg-popover border border-border rounded shadow-lg overflow-hidden">
          {/* Search */}
          <div className="p-2 border-b border-border">
            <input
              ref={searchRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tools..."
              className="w-full bg-background border border-border rounded px-2 py-1 text-xs font-mono text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent"
              data-ocid="toolbar.tool_search"
            />
          </div>
          {/* Categories */}
          <div className="max-h-72 overflow-y-auto">
            {TOOL_CATEGORIES.map((cat) => {
              const catTools = TOOLS.filter(
                (t) =>
                  t.category === cat.id &&
                  (normalizedSearch === "" ||
                    t.name.toLowerCase().includes(normalizedSearch) ||
                    t.description.toLowerCase().includes(normalizedSearch)),
              );
              if (catTools.length === 0) return null;
              return (
                <div key={cat.id}>
                  <div className="px-3 py-1 text-[10px] font-mono font-bold tracking-widest text-muted-foreground/50 bg-card border-b border-border">
                    {cat.label}
                  </div>
                  {catTools.map((t) => (
                    <button
                      key={t.name}
                      type="button"
                      aria-selected={t.name === selected}
                      onClick={() => {
                        onSelect(t.name);
                        setOpen(false);
                        setSearch("");
                      }}
                      className={cn(
                        "w-full flex items-center gap-2 px-3 py-1.5 text-xs font-mono text-left transition-colors",
                        t.name === selected
                          ? "bg-accent/10 text-accent"
                          : "text-foreground hover:bg-muted/50",
                      )}
                      data-ocid={`toolbar.tool_option.${t.name}`}
                    >
                      <span
                        className={cn(
                          "w-1.5 h-1.5 rounded-full shrink-0",
                          t.runtime === "linux" ? "bg-chart-2" : "bg-chart-5",
                        )}
                      />
                      <span className="font-bold w-24 shrink-0 truncate">
                        {t.name}
                      </span>
                      <span className="text-muted-foreground truncate text-[11px]">
                        {t.description}
                      </span>
                    </button>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function ToolBar({
  selectedTool,
  onSelectTool,
  params,
  onChangeParam,
  running,
  onRun,
  mode = "single",
  onModeChange,
}: ToolBarProps) {
  const tool = TOOLS.find((t) => t.name === selectedTool);

  const handleParamChange = useCallback(
    (name: string, value: string) => onChangeParam(name, value),
    [onChangeParam],
  );

  return (
    <div
      className="border-b border-border bg-card shrink-0"
      data-ocid="toolbar.panel"
    >
      {/* Row 1: tool selector + run */}
      <div className="px-3 py-2 flex items-center gap-2 flex-wrap">
        <span className="text-[10px] font-mono text-muted-foreground shrink-0">
          <span className="text-accent">$</span> tool:
        </span>
        <ToolDropdown
          selected={selectedTool}
          onSelect={onSelectTool}
          tool={tool}
        />
        {tool && (
          <Badge
            variant="outline"
            className={cn(
              "text-[10px] font-mono shrink-0",
              tool.runtime === "linux"
                ? "border-chart-2/40 text-chart-2"
                : "border-chart-5/40 text-chart-5",
            )}
          >
            {tool.runtime}
          </Badge>
        )}
        <div className="flex-1" />
        {/* Mode toggle */}
        {onModeChange && (
          <div className="flex items-center gap-0.5 shrink-0">
            <button
              type="button"
              onClick={() => onModeChange("single")}
              className={cn(
                "px-2 py-0.5 text-[10px] font-mono rounded-l border transition-colors",
                mode === "single"
                  ? "border-accent/40 text-accent bg-accent/5"
                  : "border-border text-muted-foreground hover:text-foreground",
              )}
              data-ocid="toolbar.mode.single_toggle"
            >
              SINGLE
            </button>
            <button
              type="button"
              onClick={() => onModeChange("chain")}
              className={cn(
                "px-2 py-0.5 text-[10px] font-mono rounded-r border border-l-0 transition-colors",
                mode === "chain"
                  ? "border-accent/40 text-accent bg-accent/5"
                  : "border-border text-muted-foreground hover:text-foreground",
              )}
              data-ocid="toolbar.mode.chain_toggle"
            >
              ⛓ CHAIN
            </button>
          </div>
        )}
        {mode === "single" && (
          <Button
            size="sm"
            onClick={onRun}
            disabled={running}
            className="h-7 text-xs font-mono gap-1.5 shrink-0"
            data-ocid="toolbar.run_button"
          >
            <Play className="w-3 h-3" />
            {running ? "running..." : "EXECUTE"}
          </Button>
        )}
      </div>

      {/* Row 2: params */}
      {tool && tool.paramSchema.length > 0 && (
        <div className="px-3 pb-2 flex flex-wrap gap-x-3 gap-y-1.5 border-t border-border pt-2">
          {tool.paramSchema.map((param) => (
            <div key={param.name} className="flex flex-col gap-0.5">
              <label
                htmlFor={`param-${param.name}`}
                className="text-[10px] font-mono text-muted-foreground"
                title={param.description}
              >
                {param.label}
                {param.required && (
                  <span className="text-destructive ml-0.5">*</span>
                )}
              </label>
              <ParamField
                param={param}
                value={params[param.name] ?? ""}
                onChange={(v) => handleParamChange(param.name, v)}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
