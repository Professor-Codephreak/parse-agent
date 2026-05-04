import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import type { ToolExample, ToolInfo } from "@/types/parse";
import { useNavigate } from "@tanstack/react-router";
import {
  BookOpen,
  ChevronRight,
  ClipboardCopy,
  ExternalLink,
  Play,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface ToolDetailPanelProps {
  tool: ToolInfo | null;
  onClose: () => void;
}

const RUNTIME_STYLES = {
  linux: { badge: "border-chart-2/50 text-chart-2 bg-chart-2/5", icon: "🐧" },
  python: { badge: "border-chart-5/50 text-chart-5 bg-chart-5/5", icon: "🐍" },
};

const CATEGORY_LABELS: Record<string, string> = {
  "text-manipulation": "TEXT MANIPULATION",
  "structured-data": "STRUCTURED DATA",
  "web-scraping": "WEB SCRAPING",
  grammars: "GRAMMARS",
  utilities: "UTILITIES",
};

function ExampleBlock({
  example,
  index,
}: { example: ToolExample; index: number }) {
  const [copiedInput, setCopiedInput] = useState(false);
  const [copiedOutput, setCopiedOutput] = useState(false);

  const copy = (text: string, setter: (v: boolean) => void) => {
    navigator.clipboard.writeText(text).then(() => {
      setter(true);
      setTimeout(() => setter(false), 1500);
    });
  };

  return (
    <div
      className="border border-border/60 rounded overflow-hidden"
      data-ocid={`tools.example.${index}`}
    >
      <div className="bg-muted/30 px-3 py-1.5 flex items-center gap-2 border-b border-border/40">
        <ChevronRight className="w-3 h-3 text-accent" />
        <span className="text-[10px] font-mono text-accent uppercase tracking-wider">
          {example.label}
        </span>
      </div>
      <div className="grid grid-cols-2 divide-x divide-border/40">
        {/* Input */}
        <div>
          <div className="px-2 py-1 flex items-center justify-between border-b border-border/30 bg-background/40">
            <span className="text-[9px] font-mono text-muted-foreground uppercase tracking-wider">
              INPUT
            </span>
            <button
              type="button"
              onClick={() => copy(example.input, setCopiedInput)}
              className="text-[9px] font-mono text-muted-foreground hover:text-accent transition-colors flex items-center gap-0.5"
              data-ocid={`tools.example.copy_input.${index}`}
            >
              <ClipboardCopy className="w-2.5 h-2.5" />
              {copiedInput ? "COPIED" : "COPY"}
            </button>
          </div>
          <pre className="px-2 py-2 text-[10px] font-mono text-foreground/80 whitespace-pre-wrap break-all leading-relaxed max-h-28 overflow-y-auto">
            {example.input}
          </pre>
        </div>
        {/* Output */}
        <div>
          <div className="px-2 py-1 flex items-center justify-between border-b border-border/30 bg-background/40">
            <span className="text-[9px] font-mono text-muted-foreground uppercase tracking-wider">
              OUTPUT
            </span>
            <button
              type="button"
              onClick={() => copy(example.output, setCopiedOutput)}
              className="text-[9px] font-mono text-muted-foreground hover:text-accent transition-colors flex items-center gap-0.5"
              data-ocid={`tools.example.copy_output.${index}`}
            >
              <ClipboardCopy className="w-2.5 h-2.5" />
              {copiedOutput ? "COPIED" : "COPY"}
            </button>
          </div>
          <pre className="px-2 py-2 text-[10px] font-mono text-accent/90 whitespace-pre-wrap break-all leading-relaxed max-h-28 overflow-y-auto">
            {example.output}
          </pre>
        </div>
      </div>
      {Object.keys(example.params).length > 0 && (
        <div className="px-3 py-2 border-t border-border/40 bg-background/20">
          <span className="text-[9px] font-mono text-muted-foreground/60 uppercase tracking-wider block mb-1">
            PARAMS
          </span>
          <div className="flex flex-wrap gap-1.5">
            {Object.entries(example.params).map(([k, v]) => (
              <code
                key={k}
                className="text-[9px] font-mono text-muted-foreground/80"
              >
                <span className="text-accent/70">{k}</span>=
                <span className="text-foreground/60">
                  {v.length > 30 ? `${v.slice(0, 30)}…` : v}
                </span>
              </code>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function ToolDetailPanel({ tool, onClose }: ToolDetailPanelProps) {
  const navigate = useNavigate();

  if (!tool) return null;

  const rt = RUNTIME_STYLES[tool.runtime];

  const copySnippet = () => {
    const params = tool.paramSchema
      .map((p) => `  ${p.name}: "..."`)
      .join(",\n");
    const snippet =
      tool.runtime === "linux"
        ? `# ${tool.name}\n# ${tool.description}\n${tool.name} ${tool.paramSchema.map((p) => `<${p.name}>`).join(" ")}`
        : `# ${tool.name}\n# ${tool.description}\nparams = {\n${params}\n}`;
    navigator.clipboard.writeText(snippet).then(() =>
      toast.success(`Copied ${tool.name} snippet`, {
        description: "Snippet copied to clipboard",
      }),
    );
  };

  const openInSandbox = () => {
    navigate({
      to: "/",
      search: { tool: tool.name } as Record<string, string>,
    });
    onClose();
  };

  return (
    <div
      className="flex flex-col h-full border-l border-border bg-card"
      data-ocid="tools.detail_panel"
    >
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-muted/20 shrink-0">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-mono font-bold text-base text-foreground">
              {tool.name}
            </span>
            <Badge
              variant="outline"
              className={cn(
                "text-[9px] font-mono uppercase tracking-wider",
                rt.badge,
              )}
            >
              {rt.icon} {tool.runtime}
            </Badge>
            <Badge
              variant="outline"
              className="text-[9px] font-mono uppercase tracking-wider border-muted-foreground/20 text-muted-foreground/60"
            >
              {CATEGORY_LABELS[tool.category] ?? tool.category}
            </Badge>
          </div>
          <p className="text-[11px] font-mono text-muted-foreground mt-0.5">
            {tool.description}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="shrink-0 p-1 rounded hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
          aria-label="Close detail panel"
          data-ocid="tools.detail_panel.close_button"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <ScrollArea className="flex-1">
        <div className="px-4 py-3 space-y-4">
          {/* Long description */}
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <BookOpen className="w-3 h-3 text-accent" />
              <span className="text-[10px] font-mono text-accent uppercase tracking-wider">
                DESCRIPTION
              </span>
            </div>
            <p className="text-xs font-mono text-muted-foreground leading-relaxed">
              {tool.longDescription}
            </p>
            {tool.docUrl && (
              <a
                href={tool.docUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[10px] font-mono text-accent/70 hover:text-accent mt-1.5 transition-colors"
              >
                <ExternalLink className="w-2.5 h-2.5" /> Official docs
              </a>
            )}
          </div>

          <Separator className="bg-border/40" />

          {/* Parameters */}
          {tool.paramSchema.length > 0 && (
            <div>
              <span className="text-[10px] font-mono text-accent uppercase tracking-wider block mb-2">
                PARAMETERS
              </span>
              <div className="space-y-2">
                {tool.paramSchema.map((param) => (
                  <div
                    key={param.name}
                    className="border border-border/50 rounded p-2.5 bg-background/40"
                    data-ocid={`tools.param.${param.name}`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <code className="text-[11px] font-mono text-accent">
                        {param.name}
                      </code>
                      <Badge
                        variant="outline"
                        className="text-[8px] font-mono border-border/40 text-muted-foreground/50 px-1 py-0"
                      >
                        {param.type}
                      </Badge>
                      {param.required && (
                        <Badge
                          variant="outline"
                          className="text-[8px] font-mono border-destructive/30 text-destructive/60 px-1 py-0"
                        >
                          required
                        </Badge>
                      )}
                    </div>
                    <p className="text-[10px] font-mono text-muted-foreground/70">
                      {param.description}
                    </p>
                    {param.placeholder && (
                      <code className="text-[9px] font-mono text-muted-foreground/40 block mt-1">
                        e.g. {param.placeholder}
                      </code>
                    )}
                    {param.options && (
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {param.options.map((opt) => (
                          <code
                            key={opt}
                            className="text-[9px] font-mono text-muted-foreground/50 bg-muted/30 px-1.5 py-0.5 rounded border border-border/30"
                          >
                            {opt}
                          </code>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <Separator className="bg-border/40" />

          {/* Examples */}
          {tool.examples.length > 0 && (
            <div>
              <span className="text-[10px] font-mono text-accent uppercase tracking-wider block mb-2">
                EXAMPLES ({tool.examples.length})
              </span>
              <div className="space-y-3">
                {tool.examples.map((ex, i) => (
                  <ExampleBlock key={ex.label} example={ex} index={i + 1} />
                ))}
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Footer actions */}
      <div className="px-4 py-3 border-t border-border bg-muted/10 shrink-0 flex gap-2">
        <Button
          variant="outline"
          size="sm"
          className="flex-1 font-mono text-[11px] gap-1.5 h-7"
          onClick={copySnippet}
          data-ocid="tools.detail_panel.copy_snippet_button"
        >
          <ClipboardCopy className="w-3 h-3" />
          COPY SNIPPET
        </Button>
        <Button
          size="sm"
          className="flex-1 font-mono text-[11px] gap-1.5 h-7"
          onClick={openInSandbox}
          data-ocid="tools.detail_panel.try_in_sandbox_button"
        >
          <Play className="w-3 h-3" />
          TRY IN SANDBOX
        </Button>
      </div>
    </div>
  );
}
