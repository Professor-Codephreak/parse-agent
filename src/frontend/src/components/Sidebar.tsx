import { TOOLS, TOOL_CATEGORIES } from "@/data/tools";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface SidebarProps {
  activeTool: string;
  onSelectTool: (name: string) => void;
}

const RUNTIME_BADGE: Record<string, string> = {
  linux: "text-chart-2",
  python: "text-chart-5",
};

export function Sidebar({ activeTool, onSelectTool }: SidebarProps) {
  const [filter, setFilter] = useState("");
  const [expanded, setExpanded] = useState<Record<string, boolean>>(
    Object.fromEntries(TOOL_CATEGORIES.map((c) => [c.id, true])),
  );

  const normalizedFilter = filter.toLowerCase();

  return (
    <aside
      className="w-52 shrink-0 bg-sidebar border-r border-sidebar-border flex flex-col overflow-hidden"
      data-ocid="sidebar.panel"
    >
      {/* Search */}
      <div className="p-2 border-b border-sidebar-border">
        <div className="flex items-center gap-1.5 bg-background border border-border rounded px-2 py-1">
          <svg
            className="w-3 h-3 text-muted-foreground shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-label="Search"
            role="img"
          >
            <title>Search</title>
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter tools..."
            className="bg-transparent text-xs font-mono text-foreground placeholder:text-muted-foreground outline-none w-full"
            aria-label="Filter tools"
            data-ocid="sidebar.search_input"
          />
        </div>
      </div>

      {/* Tool categories */}
      <nav className="flex-1 overflow-y-auto py-1" aria-label="Tools">
        {TOOL_CATEGORIES.map((cat) => {
          const catTools = TOOLS.filter(
            (t) =>
              t.category === cat.id &&
              (normalizedFilter === "" ||
                t.name.toLowerCase().includes(normalizedFilter) ||
                t.description.toLowerCase().includes(normalizedFilter)),
          );
          if (catTools.length === 0) return null;

          const isExpanded = expanded[cat.id] !== false;

          return (
            <div key={cat.id}>
              <button
                type="button"
                className="w-full flex items-center gap-1 px-3 py-1.5 text-[10px] font-mono font-bold tracking-widest text-muted-foreground hover:text-foreground transition-colors"
                onClick={() =>
                  setExpanded((p) => ({ ...p, [cat.id]: !p[cat.id] }))
                }
                data-ocid={`sidebar.category.${cat.id}`}
                aria-expanded={isExpanded}
              >
                <span
                  className={cn(
                    "transition-transform duration-150",
                    isExpanded ? "rotate-90" : "",
                  )}
                >
                  ▶
                </span>
                {cat.label}
              </button>
              {isExpanded &&
                catTools.map((tool) => (
                  <button
                    key={tool.name}
                    type="button"
                    onClick={() => onSelectTool(tool.name)}
                    className={cn(
                      "w-full flex items-center gap-2 px-5 py-1 text-xs font-mono transition-colors text-left",
                      activeTool === tool.name
                        ? "bg-accent/10 text-accent border-l-2 border-accent"
                        : "text-muted-foreground hover:text-foreground hover:bg-sidebar-accent border-l-2 border-transparent",
                    )}
                    data-ocid={`sidebar.tool.${tool.name}`}
                  >
                    <span
                      className={cn(
                        "w-1.5 h-1.5 rounded-full shrink-0",
                        tool.runtime === "linux" ? "bg-chart-2" : "bg-chart-5",
                        RUNTIME_BADGE[tool.runtime],
                      )}
                    />
                    {tool.name}
                  </button>
                ))}
            </div>
          );
        })}
      </nav>

      {/* Legend */}
      <div className="px-3 py-2 border-t border-sidebar-border flex gap-3 text-[10px] font-mono text-muted-foreground">
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-chart-2 inline-block" />
          linux
        </span>
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-chart-5 inline-block" />
          python
        </span>
      </div>
    </aside>
  );
}
