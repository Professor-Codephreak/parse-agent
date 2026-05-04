import { Header } from "@/components/Header";
import { HistorySidebar } from "@/components/HistorySidebar";
import { Sidebar } from "@/components/Sidebar";
import { useToolContext } from "@/context/ToolContext";
import { useParseHistory } from "@/hooks/useParseHistory";
import { useState } from "react";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [historySidebarOpen, setHistorySidebarOpen] = useState(true);
  const { selectedTool: activeTool, setSelectedTool: setActiveTool } =
    useToolContext();
  const { history, clearHistory, removeEntry } = useParseHistory();

  return (
    <div className="flex flex-col h-screen bg-background text-foreground overflow-hidden">
      <Header
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((v) => !v)}
        historySidebarOpen={historySidebarOpen}
        onToggleHistory={() => setHistorySidebarOpen((v) => !v)}
      />
      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* Left sidebar */}
        {sidebarOpen && (
          <Sidebar activeTool={activeTool} onSelectTool={setActiveTool} />
        )}
        {/* Main content */}
        <main
          className="flex-1 min-w-0 overflow-y-auto bg-background"
          data-active-tool={activeTool}
        >
          {children}
        </main>
        {/* Right history sidebar */}
        {historySidebarOpen && (
          <HistorySidebar
            history={history}
            onClear={clearHistory}
            onRemove={removeEntry}
          />
        )}
      </div>
      {/* Status bar */}
      <div className="h-6 bg-card border-t border-border flex items-center px-3 gap-4 text-xs text-muted-foreground font-mono shrink-0">
        <span className="text-accent">●</span>
        <span>parse.agent v1.0.0</span>
        <span className="border-l border-border pl-4">27 tools available</span>
        <span className="ml-auto">
          Ctrl+P: Parse&nbsp;&nbsp;|&nbsp;&nbsp;Ctrl+L:
          Clear&nbsp;&nbsp;|&nbsp;&nbsp;Ctrl+K: Command Palette
        </span>
      </div>
    </div>
  );
}
