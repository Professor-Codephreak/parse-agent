import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ToolInfo } from "@/types/parse";
import { Clipboard, FileUp, Trash2, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef } from "react";

interface InputPanelProps {
  tool: ToolInfo | undefined;
  value: string;
  onChange: (v: string) => void;
  onLoadSample: () => void;
  className?: string;
}

function buildLineNumbers(text: string): number[] {
  const count = text ? text.split("\n").length : 1;
  return Array.from({ length: count }, (_, i) => i + 1);
}

export function InputPanel({
  tool,
  value,
  onChange,
  onLoadSample,
  className,
}: InputPanelProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);
  const lines = useMemo(() => buildLineNumbers(value), [value]);

  // Sync scroll between gutter and textarea
  const syncScroll = useCallback(() => {
    if (gutterRef.current && textareaRef.current) {
      gutterRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  }, []);

  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.addEventListener("scroll", syncScroll);
    return () => ta.removeEventListener("scroll", syncScroll);
  }, [syncScroll]);

  const handlePaste = useCallback(async () => {
    try {
      const text = await navigator.clipboard.readText();
      onChange(text);
      textareaRef.current?.focus();
    } catch {
      // permission denied — ignore
    }
  }, [onChange]);

  const handleClear = useCallback(() => {
    onChange("");
    textareaRef.current?.focus();
  }, [onChange]);

  const handleFileUpload = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        onChange((ev.target?.result as string) ?? "");
      };
      reader.readAsText(file);
      // reset file input
      e.target.value = "";
    },
    [onChange],
  );

  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className={cn("flex flex-col min-h-0", className)}>
      {/* Panel header */}
      <div className="px-3 py-1.5 border-b border-border bg-card flex items-center gap-2 shrink-0">
        <span className="text-[10px] font-mono text-muted-foreground tracking-widest flex-1">
          INPUT
        </span>
        <span className="text-[10px] font-mono text-muted-foreground/50">
          {lines.length} line{lines.length !== 1 ? "s" : ""}
        </span>
        {tool && (
          <button
            type="button"
            onClick={onLoadSample}
            className="text-[10px] font-mono text-muted-foreground hover:text-accent transition-colors px-1.5 py-0.5 rounded border border-transparent hover:border-accent/30"
            data-ocid="input.load_sample_button"
            title="Load sample input for this tool"
          >
            SAMPLE
          </button>
        )}
        <button
          type="button"
          onClick={handlePaste}
          className="text-muted-foreground hover:text-accent transition-colors p-1 rounded"
          aria-label="Paste from clipboard"
          data-ocid="input.paste_button"
          title="Paste from clipboard"
        >
          <Clipboard className="w-3 h-3" />
        </button>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="text-muted-foreground hover:text-accent transition-colors p-1 rounded"
          aria-label="Upload file"
          data-ocid="input.upload_button"
          title="Upload a text file"
        >
          <FileUp className="w-3 h-3" />
        </button>
        <button
          type="button"
          onClick={handleClear}
          className="text-muted-foreground hover:text-destructive transition-colors p-1 rounded"
          aria-label="Clear input"
          data-ocid="input.clear_button"
          title="Clear input (Ctrl+L)"
        >
          {value ? <X className="w-3 h-3" /> : <Trash2 className="w-3 h-3" />}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".txt,.json,.xml,.csv,.yaml,.yml,.toml,.ini,.cfg,.log,.py,.sh"
          className="hidden"
          onChange={handleFileUpload}
          aria-label="Upload file input"
        />
      </div>

      {/* Editor area with gutter */}
      <div className="flex flex-1 min-h-0 overflow-hidden font-mono text-xs">
        {/* Line numbers */}
        <div
          ref={gutterRef}
          className="select-none overflow-hidden shrink-0 bg-card border-r border-border"
          aria-hidden
          style={{ width: "2.75rem" }}
        >
          {lines.map((n) => (
            <div
              key={n}
              className="px-2 text-right leading-relaxed text-muted-foreground/40"
              style={{ lineHeight: "1.5rem" }}
            >
              {n}
            </div>
          ))}
        </div>
        {/* Textarea */}
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={
            tool ? `Paste ${tool.name} input here...` : "Paste input here..."
          }
          spellCheck={false}
          className="flex-1 bg-background text-foreground font-mono text-xs p-3 resize-none outline-none border-none placeholder:text-muted-foreground/30 leading-relaxed"
          aria-label="Input text"
          data-ocid="input.textarea"
          style={{ lineHeight: "1.5rem" }}
        />
      </div>
    </div>
  );
}
