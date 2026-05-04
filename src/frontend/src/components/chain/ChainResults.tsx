import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";
import type { ChainStepData } from "./ChainStep";

interface ChainResultsProps {
  steps: ChainStepData[];
  running: boolean;
}

function StepResultItem({
  step,
  index,
  isLast,
}: {
  step: ChainStepData;
  index: number;
  isLast: boolean;
}) {
  const [expanded, setExpanded] = useState(true);
  const hasResult = !!step.result;

  return (
    <div className="flex flex-col" data-ocid={`chain.result.step.${index + 1}`}>
      {/* Step connector line */}
      <div className="flex items-stretch gap-2">
        {/* Pipe line column */}
        <div className="flex flex-col items-center w-6 shrink-0">
          <div
            className={cn(
              "w-5 h-5 rounded-full border flex items-center justify-center text-[9px] font-mono shrink-0",
              !hasResult
                ? "border-border text-muted-foreground/40"
                : step.result?.status === "ok"
                  ? "border-chart-5/60 text-chart-5 bg-chart-5/5"
                  : "border-destructive/60 text-destructive bg-destructive/5",
            )}
          >
            {index + 1}
          </div>
          {!isLast && <div className="w-px flex-1 bg-border/60 my-0.5" />}
        </div>

        {/* Result card */}
        <div className="flex-1 min-w-0 mb-2">
          <button
            type="button"
            onClick={() => hasResult && setExpanded((v) => !v)}
            className={cn(
              "w-full flex items-center gap-2 rounded border px-2 py-1.5 text-left transition-colors",
              hasResult
                ? "bg-card border-border hover:border-border/80 cursor-pointer"
                : "bg-card/40 border-border/40 cursor-default",
            )}
            data-ocid={`chain.result.toggle.${index + 1}`}
          >
            {hasResult ? (
              expanded ? (
                <ChevronDown
                  size={10}
                  className="text-muted-foreground shrink-0"
                />
              ) : (
                <ChevronRight
                  size={10}
                  className="text-muted-foreground shrink-0"
                />
              )
            ) : (
              <div className="w-2.5 h-2.5 shrink-0" />
            )}

            <span className="text-xs font-mono text-accent font-semibold">
              {step.tool}
            </span>

            {hasResult ? (
              <>
                <Badge
                  variant="outline"
                  className={cn(
                    "text-[10px] font-mono ml-auto shrink-0",
                    step.result?.status === "ok"
                      ? "border-chart-5/40 text-chart-5"
                      : "border-destructive/40 text-destructive",
                  )}
                >
                  {step.result?.status}
                </Badge>
                <span className="text-[10px] font-mono text-muted-foreground shrink-0">
                  {step.result?.durationMs}ms
                </span>
              </>
            ) : (
              <span className="text-[10px] font-mono text-muted-foreground/40 ml-auto">
                pending
              </span>
            )}
          </button>

          {/* Expanded output */}
          {hasResult && expanded && (
            <div className="mt-1 rounded border border-border/60 bg-background overflow-hidden">
              {step.result?.status === "error" ? (
                <pre className="text-[11px] font-mono text-destructive p-2 overflow-x-auto whitespace-pre-wrap">
                  {step.result.output}
                </pre>
              ) : (
                <pre className="text-[11px] font-mono text-chart-1 p-2 overflow-x-auto whitespace-pre-wrap max-h-40">
                  {step.result?.output}
                </pre>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Pipe notation between steps */}
      {!isLast && hasResult && step.result?.status === "ok" && (
        <div className="flex items-center gap-1.5 px-8 py-0.5 mb-1">
          <div className="flex-1 h-px bg-accent/20" />
          <span className="text-[9px] font-mono text-accent/60">→ pipe</span>
          <div className="flex-1 h-px bg-accent/20" />
        </div>
      )}
    </div>
  );
}

export function ChainResults({ steps, running }: ChainResultsProps) {
  if (steps.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center flex-1 text-muted-foreground gap-2"
        data-ocid="chain.results.empty_state"
      >
        <span className="text-xs font-mono text-muted-foreground/60">
          {"// add steps and run chain"}
        </span>
      </div>
    );
  }

  return (
    <div
      className="flex flex-col flex-1 overflow-y-auto p-3 gap-0"
      data-ocid="chain.results.list"
    >
      {running && (
        <div
          className="flex items-center gap-2 mb-3 px-2"
          data-ocid="chain.results.loading_state"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span className="text-[10px] font-mono text-accent animate-pulse">
            executing chain...
          </span>
        </div>
      )}
      {steps.map((step, i) => (
        <StepResultItem
          key={step.id}
          step={step}
          index={i}
          isLast={i === steps.length - 1}
        />
      ))}
    </div>
  );
}
