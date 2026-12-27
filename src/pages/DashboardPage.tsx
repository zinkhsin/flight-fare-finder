import { useQueryClient } from "@tanstack/react-query";
import { LogOut, Radar } from "lucide-react";
import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router";

import { BrandMark } from "@/components/BrandMark";
import type { AuthenticatedContext } from "@/components/AuthenticatedLayout";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/hooks/usePageMeta";
import { supabase } from "@/integrations/supabase/client";

export function DashboardPage() {
  usePageMeta({
    title: "Dashboard — Flight Price Notifier",
    description: "你的航線追蹤儀表板。",
    noindex: true,
  });
  const { user } = useOutletContext<AuthenticatedContext>();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [signingOut, setSigningOut] = useState(false);

  async function handleSignOut() {
    setSigningOut(true);
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate("/auth", { replace: true });
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <div
        className="bg-glow pointer-events-none absolute inset-x-0 top-0 h-96"
        aria-hidden="true"
      />
      <header className="relative border-b border-border">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4">
          <BrandMark />
          <Button variant="outline" size="sm" onClick={handleSignOut} disabled={signingOut}>
            <LogOut className="size-4" aria-hidden="true" />
            Sign out / 登出
          </Button>
        </div>
      </header>
      <main className="relative mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-5 py-16">
        <div className="animate-rise rounded-2xl border border-border bg-card p-8 sm:p-10">
          <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-primary-glow">
            <Radar className="size-6" aria-hidden="true" />
          </span>
          <h1 className="mt-6 text-3xl font-bold tracking-tight break-words text-foreground sm:text-4xl">
            Hi {user.email}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-foreground">
            你的航線追蹤儀表板即將上線 — 下一個里程碑會加上訂閱航線的功能。
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Your dashboard is coming soon. Route-subscription will be added in the next milestone.
          </p>
        </div>
      </main>
    </div>
  );
}
