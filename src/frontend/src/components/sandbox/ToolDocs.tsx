import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ToolInfo } from "@/types/parse";
import { BookOpen, ExternalLink } from "lucide-react";

interface ToolDocsProps {
  tool: ToolInfo | undefined;
  onLoadExample: (input: string, params: Record<string, string>) => void;
}

export function ToolDocs({ tool, onLoadExample }: ToolDocsProps) {
  if (!tool) {
    return (
      <div className="border-t border-border bg-card px-4 py-2 shrink-0 flex items-center gap-2">
        <span className="text-[10px] font-mono text-muted-foreground/40">
          Select a tool to view documentation
        </span>
      </div>
    );
  }

  return (
    <div
      className="border-t border-border bg-card px-4 py-2 shrink-0 flex items-start gap-4"
      data-ocid="docs.panel"
    >
      {/* Doc block */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <BookOpen className="w-3 h-3 text-muted-foreground/50 shrink-0" />
          <span className="text-[10px] font-mono font-bold text-accent tracking-wider">
            {tool.name}
          </span>
          <Badge
            variant="outline"
            className={cn(
              "text-[10px] font-mono",
              tool.runtime === "linux"
                ? "border-chart-2/40 text-chart-2"
                : "border-chart-5/40 text-chart-5",
            )}
          >
            {tool.runtime}
          </Badge>
          {tool.docUrl && (
            <a
              href={tool.docUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 text-[10px] font-mono text-muted-foreground/50 hover:text-accent flex items-center gap-0.5 transition-colors"
              data-ocid="docs.external_link"
            >
              <ExternalLink className="w-2.5 h-2.5" />
              docs
            </a>
          )}
        </div>
        <p className="text-[11px] font-mono text-muted-foreground leading-relaxed truncate">
          {tool.longDescription}
        </p>
        {/* Common params quick-ref */}
        {tool.paramSchema.length > 0 && (
          <div className="flex items-center gap-1.5 mt-1 flex-wrap">
            {tool.paramSchema.map((p) => (
              <span
                key={p.name}
                className="text-[10px] font-mono text-muted-foreground/60 bg-muted/40 px-1.5 py-0.5 rounded border border-border"
                title={p.description}
              >
                {p.name}
                {p.required ? "*" : "?"}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Examples */}
      {tool.examples.length > 0 && (
        <div className="flex flex-col gap-1 shrink-0 min-w-0">
          <span className="text-[10px] font-mono text-muted-foreground/50 tracking-wider">
            EXAMPLES
          </span>
          <div className="flex gap-1 flex-wrap">
            {tool.examples.map((ex, i) => (
              <button
                key={ex.label}
                type="button"
                onClick={() => onLoadExample(ex.input, ex.params)}
                className="px-2 py-0.5 text-[10px] font-mono rounded border border-border text-muted-foreground hover:text-accent hover:border-accent/40 transition-colors text-left"
                data-ocid={`docs.example.${i + 1}`}
                title={`Load: ${ex.label}`}
              >
                ex{i + 1}: {ex.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
