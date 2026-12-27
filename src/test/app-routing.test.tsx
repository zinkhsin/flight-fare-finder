import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { createMemoryRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { routes } from "@/router";

const { getUser, getSession } = vi.hoisted(() => ({ getUser: vi.fn(), getSession: vi.fn() }));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: {
      getUser,
      getSession,
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
    },
  },
}));

class IntersectionObserverStub {
  observe() {}
  disconnect() {}
}
vi.stubGlobal("IntersectionObserver", IntersectionObserverStub);

const USER = { id: "user-1", email: "user@example.com" };

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(
    <QueryClientProvider client={new QueryClient()}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
  return router;
}

describe("App routing", () => {
  beforeEach(() => {
    getUser.mockResolvedValue({ data: { user: null } });
    getSession.mockResolvedValue({ data: { session: null } });
  });

  it.each([
    ["/", "Flight Price Notifier"],
    ["/auth", "登入 Sign in"],
    ["/signup", "註冊 Sign up"],
    ["/no-such-page", "404"],
  ])("renders %s", async (path, heading) => {
    renderAt(path);
    expect(await screen.findByRole("heading", { level: 1, name: heading })).toBeInTheDocument();
  });

  it("sends signed-out visitors from /app to sign-in", async () => {
    const router = renderAt("/app");
    await screen.findByRole("heading", { level: 1, name: "登入 Sign in" });
    expect(router.state.location.pathname).toBe("/auth");
  });

  it("shows the dashboard to a signed-in user who opens /app directly", async () => {
    getUser.mockResolvedValue({ data: { user: USER } });
    getSession.mockResolvedValue({ data: { session: { user: USER } } });
    const router = renderAt("/app");
    await screen.findByRole("heading", { level: 1, name: `Hi ${USER.email}` });
    expect(router.state.location.pathname).toBe("/app");
  });
});
