import { TOOLS, TOOL_CATEGORIES, getToolsByCategory } from "@/data/tools";
import { cn } from "@/lib/utils";

interface CategoryTabsProps {
  activeCategory: string | null;
  onSelect: (cat: string | null) => void;
}

export function CategoryTabs({ activeCategory, onSelect }: CategoryTabsProps) {
  return (
    <div
      className="flex items-center gap-1 flex-wrap"
      data-ocid="tools.category_tabs"
    >
      <button
        type="button"
        onClick={() => onSelect(null)}
        className={cn(
          "px-2.5 py-1 text-[10px] font-mono rounded border transition-colors",
          activeCategory === null
            ? "border-accent/60 text-accent bg-accent/10"
            : "border-border text-muted-foreground hover:text-foreground hover:border-border/80",
        )}
        data-ocid="tools.filter.all"
      >
        ALL ({TOOLS.length})
      </button>
      {TOOL_CATEGORIES.map((cat) => (
        <button
          key={cat.id}
          type="button"
          onClick={() => onSelect(activeCategory === cat.id ? null : cat.id)}
          className={cn(
            "px-2.5 py-1 text-[10px] font-mono rounded border transition-colors",
            activeCategory === cat.id
              ? "border-accent/60 text-accent bg-accent/10"
              : "border-border text-muted-foreground hover:text-foreground hover:border-border/80",
          )}
          data-ocid={`tools.filter.${cat.id}`}
        >
          {cat.label} ({getToolsByCategory(cat.id).length})
        </button>
      ))}
    </div>
  );
}
