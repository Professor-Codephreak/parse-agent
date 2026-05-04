import { createActor } from "@/backend";
import type {
  ChainResponse,
  ChainStep,
  ParseRequest,
  ParseResponse,
  ToolInfo,
} from "@/types/parse";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery } from "@tanstack/react-query";

// ── getTools ──────────────────────────────────────────────────────────────────
export function useGetTools() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ToolInfo[]>({
    queryKey: ["tools"],
    queryFn: async () => {
      if (!actor) return [];
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (actor as any).getTools() as Promise<ToolInfo[]>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

// ── getTool ───────────────────────────────────────────────────────────────────
export function useGetTool(name: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ToolInfo | null>({
    queryKey: ["tool", name],
    queryFn: async () => {
      if (!actor || !name) return null;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const result = (await (actor as any).getTool(name)) as ToolInfo[] | null;
      return result?.[0] ?? null;
    },
    enabled: !!actor && !isFetching && !!name,
    staleTime: 5 * 60 * 1000,
  });
}

// ── parse ─────────────────────────────────────────────────────────────────────
export function useParse() {
  const { actor } = useActor(createActor);
  return useMutation<
    ParseResponse,
    Error,
    { req: ParseRequest; sessionId: string }
  >({
    mutationFn: async ({ req, sessionId }) => {
      if (!actor) throw new Error("Actor not ready");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (actor as any).parse(req, sessionId) as Promise<ParseResponse>;
    },
  });
}

// ── parseChain ────────────────────────────────────────────────────────────────
export function useParseChain() {
  const { actor } = useActor(createActor);
  return useMutation<
    ChainResponse,
    Error,
    { steps: ChainStep[]; sessionId: string }
  >({
    mutationFn: async ({ steps, sessionId }) => {
      if (!actor) throw new Error("Actor not ready");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (actor as any).parseChain(
        steps,
        sessionId,
      ) as Promise<ChainResponse>;
    },
  });
}
