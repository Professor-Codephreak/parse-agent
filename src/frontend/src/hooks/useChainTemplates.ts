import type { ChainStep } from "@/types/parse";
import { useCallback, useState } from "react";

export interface ChainTemplate {
  id: string;
  name: string;
  steps: ChainStepTemplate[];
  createdAt: number;
}

export interface ChainStepTemplate {
  tool: string;
  params: [string, string][];
}

const STORAGE_KEY = "parse_agent_chain_templates";

function loadTemplates(): ChainTemplate[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ChainTemplate[]) : [];
  } catch {
    return [];
  }
}

function saveTemplates(templates: ChainTemplate[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(templates));
}

export function useChainTemplates() {
  const [templates, setTemplates] = useState<ChainTemplate[]>(loadTemplates);

  const saveTemplate = useCallback((name: string, steps: ChainStep[]) => {
    const template: ChainTemplate = {
      id: `${Date.now()}`,
      name,
      steps: steps.map((s) => ({ tool: s.tool, params: s.params })),
      createdAt: Date.now(),
    };
    setTemplates((prev) => {
      const updated = [template, ...prev];
      saveTemplates(updated);
      return updated;
    });
    return template;
  }, []);

  const deleteTemplate = useCallback((id: string) => {
    setTemplates((prev) => {
      const updated = prev.filter((t) => t.id !== id);
      saveTemplates(updated);
      return updated;
    });
  }, []);

  const renameTemplate = useCallback((id: string, name: string) => {
    setTemplates((prev) => {
      const updated = prev.map((t) => (t.id === id ? { ...t, name } : t));
      saveTemplates(updated);
      return updated;
    });
  }, []);

  return { templates, saveTemplate, deleteTemplate, renameTemplate };
}
