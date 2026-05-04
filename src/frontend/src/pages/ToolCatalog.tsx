import { CategoryTabs } from "@/components/catalog/CategoryTabs";
import { ToolCard } from "@/components/catalog/ToolCard";
import { ToolDetailPanel } from "@/components/catalog/ToolDetailPanel";
import { Input } from "@/components/ui/input";
import { TOOLS } from "@/data/tools";
import type { ToolInfo } from "@/types/parse";
import { Search } from "lucide-react";
import { useState } from "react";

export default function ToolCatalog() {
  const [filter, setFilter] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedTool, setSelectedTool] = useState<ToolInfo | null>(null);

  const normalizedFilter = filter.toLowerCase();
  const filteredTools = TOOLS.filter(
    (t) =>
      (activeCategory === null || t.category === activeCategory) &&
      (normalizedFilter === "" ||
        t.name.toLowerCase().includes(normalizedFilter) ||
        t.description.toLowerCase().includes(normalizedFilter) ||
        t.longDescription.toLowerCase().includes(normalizedFilter) ||
        t.category.toLowerCase().includes(normalizedFilter)),
  );

  const handleSelect = (tool: ToolInfo) => {
    setSelectedTool((prev) => (prev?.name === tool.name ? null : tool));
  };

  return (
    <div className="flex flex-col h-full" data-ocid="tools.page">
      {/* Top toolbar */}
      <div className="border-b border-border bg-card px-4 py-2.5 shrink-0">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs font-mono text-muted-foreground shrink-0">
            <span className="text-accent">$</span> ls tools/{" "}
            <span className="text-muted-foreground/40">--all 27</span>
          </span>
          <div className="relative max-w-xs w-full">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-muted-foreground pointer-events-none" />
            <Input
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Search tools, categories, descriptions…"
              className="pl-7 text-xs font-mono h-7 bg-background"
              data-ocid="tools.search_input"
            />
          </div>
          <span className="ml-auto text-[10px] font-mono text-muted-foreground shrink-0">
            <span className="text-accent">{filteredTools.length}</span> /{" "}
            {TOOLS.length} tools
          </span>
        </div>
        <CategoryTabs
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />
      </div>

      {/* Body: grid + detail panel */}
      <div className="flex flex-1 min-h-0">
        {/* Tool grid */}
        <div className="flex-1 overflow-y-auto p-4">
          {filteredTools.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center h-48 gap-3 text-muted-foreground"
              data-ocid="tools.empty_state"
            >
              <span className="text-5xl opacity-10 select-none">∅</span>
              <span className="font-mono text-sm">
                No tools match your query.
              </span>
              <span className="font-mono text-xs text-muted-foreground/40">
                Try searching by name, category, or description.
              </span>
            </div>
          ) : (
            <div
              className="grid gap-2"
              style={{
                gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              }}
            >
              {filteredTools.map((tool, i) => (
                <ToolCard
                  key={tool.name}
                  tool={tool}
                  isSelected={selectedTool?.name === tool.name}
                  onSelect={handleSelect}
                  index={i + 1}
                />
              ))}
            </div>
          )}
        </div>

        {/* Detail slide-in panel */}
        {selectedTool && (
          <div className="w-[380px] xl:w-[420px] shrink-0 overflow-hidden">
            <ToolDetailPanel
              tool={selectedTool}
              onClose={() => setSelectedTool(null)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
