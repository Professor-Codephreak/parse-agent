import { ToolProvider } from "@/context/ToolContext";
import { createRouter } from "@/router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "@tanstack/react-router";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 30_000,
    },
  },
});

const router = createRouter();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ToolProvider>
        <RouterProvider router={router} />
      </ToolProvider>
    </QueryClientProvider>
  );
}
