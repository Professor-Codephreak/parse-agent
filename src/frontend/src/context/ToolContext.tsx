import { createContext, useContext, useState } from "react";

interface ToolContextValue {
  selectedTool: string;
  setSelectedTool: (tool: string) => void;
}

const ToolContext = createContext<ToolContextValue | null>(null);

export function ToolProvider({ children }: { children: React.ReactNode }) {
  const [selectedTool, setSelectedTool] = useState<string>("awk");
  return (
    <ToolContext.Provider value={{ selectedTool, setSelectedTool }}>
      {children}
    </ToolContext.Provider>
  );
}

export function useToolContext(): ToolContextValue {
  const ctx = useContext(ToolContext);
  if (!ctx)
    throw new Error("useToolContext must be used inside <ToolProvider>");
  return ctx;
}
