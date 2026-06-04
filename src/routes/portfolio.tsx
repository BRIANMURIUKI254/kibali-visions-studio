import { createFileRoute, Outlet } from "@tanstack/react-router";

/** Layout route — child routes (index + $slug) render in the Outlet. */
export const Route = createFileRoute("/portfolio")({
  component: () => <Outlet />,
});
