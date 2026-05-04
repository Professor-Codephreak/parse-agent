import { Link } from "@tanstack/react-router";
import {
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  Terminal,
} from "lucide-react";

interface HeaderProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  historySidebarOpen: boolean;
  onToggleHistory: () => void;
}

export function Header({
  sidebarOpen,
  onToggleSidebar,
  historySidebarOpen,
  onToggleHistory,
}: HeaderProps) {
  return (
    <header className="h-10 bg-card border-b border-border flex items-center px-3 gap-3 shrink-0 z-10">
      {/* Logo + brand */}
      <button
        type="button"
        onClick={onToggleSidebar}
        className="text-muted-foreground hover:text-foreground transition-colors p-1 -ml-1"
        aria-label="Toggle tool sidebar"
        data-ocid="layout.sidebar_toggle"
      >
        {sidebarOpen ? (
          <PanelLeftClose className="w-4 h-4" />
        ) : (
          <PanelLeftOpen className="w-4 h-4" />
        )}
      </button>

      <Link to="/" className="flex items-center gap-2 mr-2">
        <Terminal className="w-4 h-4 text-accent" />
        <span className="font-mono font-bold text-sm text-foreground tracking-tight">
          parse.agent
        </span>
      </Link>

      {/* Nav tabs */}
      <nav className="flex items-center gap-1" aria-label="Main navigation">
        <Link
          to="/"
          className="px-3 py-1 text-xs font-mono rounded border border-transparent hover:border-border text-muted-foreground hover:text-foreground transition-colors [&.active]:text-accent [&.active]:border-accent/30 [&.active]:bg-accent/5"
          data-ocid="nav.sandbox_link"
        >
          SANDBOX
        </Link>
        <Link
          to="/tools"
          className="px-3 py-1 text-xs font-mono rounded border border-transparent hover:border-border text-muted-foreground hover:text-foreground transition-colors [&.active]:text-accent [&.active]:border-accent/30 [&.active]:bg-accent/5"
          data-ocid="nav.tools_link"
        >
          TOOLS
        </Link>
      </nav>

      <div className="flex-1" />

      {/* API docs hint */}
      <span className="text-xs font-mono text-muted-foreground hidden md:inline">
        <span className="text-accent/60">POST</span>{" "}
        <span className="text-muted-foreground/60">/api/parse</span>
      </span>

      {/* History toggle */}
      <button
        type="button"
        onClick={onToggleHistory}
        className="text-muted-foreground hover:text-foreground transition-colors p-1"
        aria-label="Toggle history sidebar"
        data-ocid="layout.history_toggle"
      >
        {historySidebarOpen ? (
          <PanelRightClose className="w-4 h-4" />
        ) : (
          <PanelRightOpen className="w-4 h-4" />
        )}
      </button>
    </header>
  );
}
