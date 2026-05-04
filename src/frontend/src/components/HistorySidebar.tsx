import { cn } from "@/lib/utils";
import type { ParseHistory } from "@/types/parse";
import { CheckCircle, Clock, Trash2, X, XCircle } from "lucide-react";

interface HistorySidebarProps {
  history: ParseHistory[];
  onClear: () => void;
  onRemove: (id: string) => void;
}

function StatusIcon({ status }: { status: ParseHistory["status"] }) {
  if (status === "ok") return <CheckCircle className="w-3 h-3 text-chart-5" />;
  if (status === "error")
    return <XCircle className="w-3 h-3 text-destructive" />;
  return <Clock className="w-3 h-3 text-chart-4" />;
}

function relativeTime(ts: number): string {
  const diff = Date.now() - ts;
  if (diff < 60_000) return `${Math.floor(diff / 1000)}s ago`;
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)}m ago`;
  return `${Math.floor(diff / 3_600_000)}h ago`;
}

export function HistorySidebar({
  history,
  onClear,
  onRemove,
}: HistorySidebarProps) {
  return (
    <aside
      className="w-52 shrink-0 bg-sidebar border-l border-sidebar-border flex flex-col overflow-hidden"
      data-ocid="history.panel"
    >
      {/* Header */}
      <div className="h-9 border-b border-sidebar-border flex items-center px-3 gap-2 shrink-0">
        <span className="text-[10px] font-mono font-bold tracking-widest text-muted-foreground flex-1">
          HISTORY
        </span>
        {history.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="text-muted-foreground hover:text-destructive transition-colors p-0.5"
            aria-label="Clear history"
            data-ocid="history.clear_button"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        )}
      </div>

      {/* Entries */}
      <div className="flex-1 overflow-y-auto">
        {history.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center h-32 text-muted-foreground text-xs font-mono px-3 text-center"
            data-ocid="history.empty_state"
          >
            <span className="text-2xl mb-2 opacity-30">{"//"}</span>
            <span>No runs yet.</span>
            <span className="mt-1 text-[10px] opacity-60">
              Run a parse to see history.
            </span>
          </div>
        ) : (
          history.map((entry, i) => (
            <div
              key={entry.id}
              className={cn(
                "group flex flex-col gap-0.5 px-3 py-2 border-b border-border/40 hover:bg-sidebar-accent transition-colors",
              )}
              data-ocid={`history.item.${i + 1}`}
            >
              <div className="flex items-center gap-1.5">
                <StatusIcon status={entry.status} />
                <span className="text-xs font-mono text-accent truncate flex-1">
                  {entry.tool}
                </span>
                <button
                  type="button"
                  onClick={() => onRemove(entry.id)}
                  className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-foreground transition-all"
                  aria-label="Remove entry"
                  data-ocid={`history.remove_button.${i + 1}`}
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
              <p className="text-[10px] font-mono text-muted-foreground truncate pl-4">
                {entry.inputPreview}
              </p>
              <div className="flex items-center gap-2 pl-4">
                <span className="text-[10px] font-mono text-muted-foreground/60">
                  {relativeTime(entry.timestamp)}
                </span>
                <span className="text-[10px] font-mono text-muted-foreground/40">
                  {entry.durationMs}ms
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Summary */}
      <div className="px-3 py-2 border-t border-sidebar-border text-[10px] font-mono text-muted-foreground flex gap-2">
        <span className="text-chart-5">
          {history.filter((h) => h.status === "ok").length} ok
        </span>
        <span className="text-destructive">
          {history.filter((h) => h.status === "error").length} err
        </span>
        <span className="ml-auto">{history.length}/10</span>
      </div>
    </aside>
  );
}
