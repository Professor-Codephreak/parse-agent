import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ParseStatus } from "@/types/parse";
import { Check, Copy, Download } from "lucide-react";
import { useCallback, useState } from "react";

interface OutputPanelProps {
  output: string;
  status: ParseStatus | null;
  running: boolean;
  toolName: string;
  durationMs: number | null;
  className?: string;
}

type OutputFormat = "json" | "xml" | "csv" | "plain";

function detectFormat(text: string): OutputFormat {
  const trimmed = text.trimStart();
  if (trimmed.startsWith("{") || trimmed.startsWith("[")) return "json";
  if (trimmed.startsWith("<")) return "xml";
  const firstLine = trimmed.split("\n")[0];
  if (
    firstLine.includes(",") &&
    !firstLine.includes("<") &&
    !firstLine.includes("{")
  )
    return "csv";
  return "plain";
}

type SyntaxPart = { type: string; val: string; k: number };

function JsonHighlight({ text }: { text: string }) {
  const parts: SyntaxPart[] = [];
  const regex =
    /"[^"\\]*(?:\\.[^"\\]*)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|[{}[\],:]|[\s\S]/g;
  let k = 0;
  let m = regex.exec(text);
  while (m !== null) {
    const v = m[0];
    let type = "plain";
    if (v.startsWith('"')) type = "string";
    else if (v === "true" || v === "false" || v === "null") type = "keyword";
    else if (/^-?\d/.test(v)) type = "number";
    else if ("{}[],:".includes(v) && v.length === 1) type = "punct";
    const last = parts[parts.length - 1];
    if (last && last.type === type) {
      last.val += v;
    } else {
      parts.push({ type, val: v, k: k++ });
    }
    m = regex.exec(text);
  }
  return (
    <>
      {parts.map((p) => {
        if (p.type === "string")
          return (
            <span key={p.k} className="text-chart-5">
              {p.val}
            </span>
          );
        if (p.type === "keyword")
          return (
            <span key={p.k} className="text-chart-3">
              {p.val}
            </span>
          );
        if (p.type === "number")
          return (
            <span key={p.k} className="text-chart-4">
              {p.val}
            </span>
          );
        if (p.type === "punct")
          return (
            <span key={p.k} className="text-muted-foreground">
              {p.val}
            </span>
          );
        return <span key={p.k}>{p.val}</span>;
      })}
    </>
  );
}

function XmlHighlight({ text }: { text: string }) {
  const parts: SyntaxPart[] = [];
  const regex = /(<[^>]+>)|("[^"]*")|([^<"]+)/g;
  let k = 0;
  let m = regex.exec(text);
  while (m !== null) {
    if (m[1]) parts.push({ type: "tag", val: m[1], k: k++ });
    else if (m[2]) parts.push({ type: "attr", val: m[2], k: k++ });
    else if (m[3]) parts.push({ type: "text", val: m[3], k: k++ });
    m = regex.exec(text);
  }
  return (
    <>
      {parts.map((p) => {
        if (p.type === "tag")
          return (
            <span key={p.k} className="text-chart-1">
              {p.val}
            </span>
          );
        if (p.type === "attr")
          return (
            <span key={p.k} className="text-chart-5">
              {p.val}
            </span>
          );
        return <span key={p.k}>{p.val}</span>;
      })}
    </>
  );
}

function CsvHighlight({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((line) => {
        const cells = line.split(",");
        const rowKey = line.slice(0, 40);
        return (
          <span key={rowKey}>
            {cells.map((cell, col) => {
              const cellKey = `${rowKey}:${col}:${cell.slice(0, 20)}`;
              const isHeader = lines.indexOf(line) === 0;
              return (
                <span key={cellKey}>
                  {col > 0 && <span className="text-muted-foreground">,</span>}
                  <span className={isHeader ? "text-chart-4" : "text-chart-1"}>
                    {cell}
                  </span>
                </span>
              );
            })}
            {lines.indexOf(line) < lines.length - 1 && "\n"}
          </span>
        );
      })}
    </>
  );
}

function renderHighlighted(text: string, format: OutputFormat) {
  if (format === "json") return <JsonHighlight text={text} />;
  if (format === "xml") return <XmlHighlight text={text} />;
  if (format === "csv") return <CsvHighlight text={text} />;
  return <span className="text-chart-1">{text}</span>;
}

export function OutputPanel({
  output,
  status,
  running,
  toolName,
  durationMs,
  className,
}: OutputPanelProps) {
  const [copied, setCopied] = useState(false);

  const format = output ? detectFormat(output) : "plain";

  const handleCopy = useCallback(async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }, [output]);

  const handleDownload = useCallback(() => {
    if (!output) return;
    const ext =
      format === "json"
        ? "json"
        : format === "xml"
          ? "xml"
          : format === "csv"
            ? "csv"
            : "txt";
    const blob = new Blob([output], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${toolName}-output.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  }, [output, toolName, format]);

  const isError = status === "error";

  return (
    <div className={cn("flex flex-col min-h-0", className)}>
      {/* Panel header */}
      <div className="px-3 py-1.5 border-b border-border bg-card flex items-center gap-2 shrink-0">
        <span className="text-[10px] font-mono text-muted-foreground tracking-widest flex-1">
          OUTPUT
        </span>
        {durationMs !== null && status === "ok" && (
          <span className="text-[10px] font-mono text-muted-foreground/50">
            {durationMs}ms
          </span>
        )}
        {status && (
          <Badge
            variant="outline"
            className={cn(
              "text-[10px] font-mono",
              status === "ok"
                ? "border-chart-5/40 text-chart-5"
                : "border-destructive/40 text-destructive",
            )}
            data-ocid="output.status_badge"
          >
            {status}
          </Badge>
        )}
        {output && !isError && (
          <>
            <Badge
              variant="outline"
              className="text-[10px] font-mono border-border text-muted-foreground/60"
            >
              {format}
            </Badge>
            <button
              type="button"
              onClick={handleCopy}
              className="text-muted-foreground hover:text-accent transition-colors p-1 rounded"
              aria-label="Copy output"
              data-ocid="output.copy_button"
              title="Copy output to clipboard"
            >
              {copied ? (
                <Check className="w-3 h-3 text-chart-5" />
              ) : (
                <Copy className="w-3 h-3" />
              )}
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="text-muted-foreground hover:text-accent transition-colors p-1 rounded"
              aria-label="Download output"
              data-ocid="output.download_button"
              title="Download as file"
            >
              <Download className="w-3 h-3" />
            </button>
          </>
        )}
      </div>

      {/* Content */}
      <pre
        className="flex-1 bg-background font-mono text-xs p-3 overflow-auto whitespace-pre-wrap leading-relaxed"
        data-ocid="output.content"
      >
        {running ? (
          <span className="text-muted-foreground animate-pulse">
            running {toolName}...
          </span>
        ) : isError ? (
          <span className="text-destructive" data-ocid="output.error_state">
            {output}
          </span>
        ) : output ? (
          renderHighlighted(output, format)
        ) : (
          <span
            className="text-muted-foreground/30"
            data-ocid="output.empty_state"
          >
            {"// output will appear here"}
            {"// press EXECUTE or Ctrl+Enter to run"}
          </span>
        )}
      </pre>
    </div>
  );
}
