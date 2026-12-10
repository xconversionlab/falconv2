import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/auth/$")({
  server: {
    handlers: {
      GET: ({ request }) => import("@/lib/auth/server").then(({ auth }) => auth.handler(request)),
      POST: ({ request }) => import("@/lib/auth/server").then(({ auth }) => auth.handler(request)),
    },
  },
});
