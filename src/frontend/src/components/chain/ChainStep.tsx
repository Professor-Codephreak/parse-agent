import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TOOLS, getToolByName } from "@/data/tools";
import { cn } from "@/lib/utils";
import type { ParseStatus } from "@/types/parse";
import type { ParamSchema } from "@/types/parse";
import { ChevronDown, ChevronUp, Grip, X } from "lucide-react";

export interface ChainStepData {
  id: string;
  tool: string;
  params: [string, string][];
  result?: {
    status: ParseStatus;
    output: string;
    durationMs: number;
  };
}

interface ChainStepProps {
  step: ChainStepData;
  index: number;
  total: number;
  onToolChange: (id: string, tool: string) => void;
  onParamChange: (id: string, name: string, value: string) => void;
  onRemove: (id: string) => void;
  onMoveUp: (id: string) => void;
  onMoveDown: (id: string) => void;
}

function getParam(params: [string, string][], name: string): string {
  return params.find(([k]) => k === name)?.[1] ?? "";
}

function ParamField({
  param,
  value,
  onChange,
  stepId,
  inputId,
}: {
  param: ParamSchema;
  value: string;
  onChange: (v: string) => void;
  stepId: string;
  inputId: string;
}) {
  const baseClass =
    "bg-background border border-border rounded text-xs font-mono text-foreground focus:outline-none focus:border-accent transition-colors";
  if (param.type === "select") {
    return (
      <select
        id={inputId}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(baseClass, "px-2 py-0.5")}
        data-ocid={`chain.step.param.${param.name}`}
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
        id={inputId}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={param.placeholder}
        rows={2}
        className={cn(baseClass, "px-2 py-1 resize-none w-48")}
        data-ocid={`chain.step.param.${stepId}.${param.name}`}
      />
    );
  }
  return (
    <input
      id={inputId}
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={param.placeholder}
      className={cn(baseClass, "px-2 py-0.5 w-36")}
      data-ocid={`chain.step.param.${stepId}.${param.name}`}
    />
  );
}

export function ChainStepCard({
  step,
  index,
  total,
  onToolChange,
  onParamChange,
  onRemove,
  onMoveUp,
  onMoveDown,
}: ChainStepProps) {
  const toolInfo = getToolByName(step.tool);

  return (
    <div
      className="border border-border rounded bg-card"
      data-ocid={`chain.step.${index + 1}`}
    >
      {/* Step header */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-border/60">
        {/* Drag handle placeholder / move arrows */}
        <button
          type="button"
          className="text-muted-foreground/40 cursor-grab active:cursor-grabbing"
          aria-label="Drag to reorder"
        >
          <Grip size={12} />
        </button>

        <span className="text-[10px] font-mono text-muted-foreground w-5 shrink-0">
          [{index + 1}]
        </span>

        {/* Tool selector */}
        <select
          value={step.tool}
          onChange={(e) => onToolChange(step.id, e.target.value)}
          className="bg-background border border-border rounded text-xs font-mono text-foreground px-2 py-0.5 focus:outline-none focus:border-accent flex-1 min-w-0"
          data-ocid={`chain.step.tool_select.${index + 1}`}
        >
          {TOOLS.map((t) => (
            <option key={t.name} value={t.name}>
              {t.name}
            </option>
          ))}
        </select>

        {toolInfo && (
          <Badge
            variant="outline"
            className={cn(
              "text-[10px] font-mono shrink-0",
              toolInfo.runtime === "linux"
                ? "border-chart-2/40 text-chart-2"
                : "border-chart-5/40 text-chart-5",
            )}
          >
            {toolInfo.runtime}
          </Badge>
        )}

        {/* Move controls */}
        <div className="flex gap-0.5 shrink-0">
          <button
            type="button"
            onClick={() => onMoveUp(step.id)}
            disabled={index === 0}
            className="p-0.5 text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            aria-label="Move step up"
            data-ocid={`chain.step.move_up.${index + 1}`}
          >
            <ChevronUp size={12} />
          </button>
          <button
            type="button"
            onClick={() => onMoveDown(step.id)}
            disabled={index === total - 1}
            className="p-0.5 text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            aria-label="Move step down"
            data-ocid={`chain.step.move_down.${index + 1}`}
          >
            <ChevronDown size={12} />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onRemove(step.id)}
          className="p-0.5 text-muted-foreground hover:text-destructive transition-colors shrink-0"
          aria-label="Remove step"
          data-ocid={`chain.step.remove.${index + 1}`}
        >
          <X size={12} />
        </button>
      </div>

      {/* Params */}
      {toolInfo && toolInfo.paramSchema.length > 0 && (
        <div className="px-3 py-2 flex flex-wrap gap-2">
          {toolInfo.paramSchema.map((param) => (
            <div key={param.name} className="flex flex-col gap-0.5">
              <label
                htmlFor={`param-${step.id}-${param.name}`}
                className="text-[10px] font-mono text-muted-foreground"
              >
                {param.label}
                {param.required && (
                  <span className="text-destructive ml-0.5">*</span>
                )}
              </label>
              <ParamField
                param={param}
                value={getParam(step.params, param.name)}
                onChange={(v) => onParamChange(step.id, param.name, v)}
                stepId={step.id}
                inputId={`param-${step.id}-${param.name}`}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
