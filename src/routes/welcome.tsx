/**
 * Legacy `/welcome` — keep old links working; marketing front door is `/`.
 */
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/welcome")({
  beforeLoad: () => {
    throw redirect({ to: "/" });
  },
  component: () => null,
});
