import { Layout } from "@/components/Layout";
import {
  Outlet,
  createRootRoute,
  createRoute,
  createRouter as createTanStackRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const SandboxPage = lazy(() => import("@/pages/Sandbox"));
const ToolCatalogPage = lazy(() => import("@/pages/ToolCatalog"));

const RootComponent = () => (
  <Layout>
    <Suspense
      fallback={
        <div className="flex items-center justify-center h-full text-muted-foreground font-mono text-sm">
          loading...
        </div>
      }
    >
      <Outlet />
    </Suspense>
  </Layout>
);

const rootRoute = createRootRoute({ component: RootComponent });

const sandboxRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => <SandboxPage />,
});

const toolsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/tools",
  component: () => <ToolCatalogPage />,
});

export const routeTree = rootRoute.addChildren([sandboxRoute, toolsRoute]);

export function createRouter() {
  return createTanStackRouter({ routeTree });
}
