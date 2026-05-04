import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ToolInfo } from "@/types/parse";

interface ToolCardProps {
  tool: ToolInfo;
  isSelected: boolean;
  onSelect: (tool: ToolInfo) => void;
  index: number;
}

const RUNTIME_STYLES = {
  linux: {
    badge: "border-chart-2/50 text-chart-2 bg-chart-2/5",
    icon: "🐧",
    dot: "bg-chart-2",
  },
  python: {
    badge: "border-chart-5/50 text-chart-5 bg-chart-5/5",
    icon: "🐍",
    dot: "bg-chart-5",
  },
};

export function ToolCard({ tool, isSelected, onSelect, index }: ToolCardProps) {
  const rt = RUNTIME_STYLES[tool.runtime];
  return (
    <button
      type="button"
      onClick={() => onSelect(tool)}
      className={cn(
        "text-left border rounded p-3 flex flex-col gap-2 transition-colors group w-full",
        isSelected
          ? "border-accent/70 bg-accent/8 ring-1 ring-accent/30"
          : "border-border bg-card hover:border-accent/40 hover:bg-accent/5",
      )}
      data-ocid={`tools.item.${index}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <span
            className={cn("w-1.5 h-1.5 rounded-full shrink-0 mt-0.5", rt.dot)}
          />
          <span
            className={cn(
              "font-mono font-bold text-sm truncate transition-colors",
              isSelected
                ? "text-accent"
                : "text-foreground group-hover:text-accent",
            )}
          >
            {tool.name}
          </span>
        </div>
        <Badge
          variant="outline"
          className={cn(
            "text-[9px] font-mono shrink-0 uppercase tracking-wider",
            rt.badge,
          )}
        >
          {rt.icon} {tool.runtime}
        </Badge>
      </div>
      <p className="text-[11px] font-mono text-muted-foreground leading-relaxed line-clamp-2">
        {tool.description}
      </p>
      {tool.examples.length > 0 && (
        <div className="mt-auto pt-1 border-t border-border/30">
          <code className="text-[10px] font-mono text-accent/60 truncate block">
            → {tool.examples[0].label}
          </code>
        </div>
      )}
    </button>
  );
}
