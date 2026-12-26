import { createFileRoute, Link } from "@tanstack/react-router";
import { BellRing, CalendarX2, Radar, type LucideIcon } from "lucide-react";

import { BrandMark } from "@/components/BrandMark";
import { FadeIn } from "@/components/FadeIn";
import { Button } from "@/components/ui/button";
import { useSessionUser } from "@/hooks/useSessionUser";

const TITLE = "Flight Price Notifier 機票降價通知";
const DESCRIPTION =
  "設定航線與目標價，機票降價就通知你。持續監控台北出發的熱門航線，低於目標價就寄 email 提醒。";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LandingPage,
});

interface Feature {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  body: string;
}

const FEATURES: Feature[] = [
  {
    icon: Radar,
    title: "盯緊熱門航線",
    subtitle: "Always-on route watching",
    body: "持續監控台北出發的熱門航線（東京、首爾），自動抓最低票價。",
  },
  {
    icon: BellRing,
    title: "達標自動通知",
    subtitle: "Target-price email alerts",
    body: "低於你設定的目標價，就寄 email 提醒你，附上立即訂購連結。",
  },
  {
    icon: CalendarX2,
    title: "隨時取消",
    subtitle: "Cancel anytime",
    body: "月訂閱制，不想用隨時停，沒有綁約。",
  },
];

function LandingPage() {
  const sessionUser = useSessionUser();

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-background">
      <div
        className="bg-glow pointer-events-none absolute inset-x-0 top-0 h-[36rem]"
        aria-hidden="true"
      />

      <header className="relative">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-5">
          <BrandMark />
          {sessionUser ? (
            <Button asChild>
              <Link to="/app">Dashboard / 儀表板</Link>
            </Button>
          ) : (
            <Button asChild>
              <Link to="/auth">Sign in / 登入</Link>
            </Button>
          )}
        </div>
      </header>

      <main className="relative flex-1">
        <section className="mx-auto w-full max-w-4xl px-5 pt-16 pb-20 text-center sm:pt-24 sm:pb-28">
          <p className="animate-rise inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary-glow" aria-hidden="true" />
            機票降價通知 · 台北出發
          </p>
          <h1
            className="animate-rise text-gradient mt-7 text-5xl leading-[1.05] font-extrabold tracking-tight sm:text-7xl"
            style={{ animationDelay: "80ms" }}
          >
            Flight Price Notifier
          </h1>
          <p
            className="animate-rise mt-7 text-2xl leading-snug font-semibold text-foreground sm:text-3xl"
            style={{ animationDelay: "160ms" }}
          >
            設定航線與目標價，機票降價就通知你
          </p>
          <p
            className="animate-rise mx-auto mt-4 max-w-xl text-base text-muted-foreground sm:text-lg"
            style={{ animationDelay: "220ms" }}
          >
            Set a route and a target price — we email you when the fare drops.
          </p>
        </section>

        <section aria-labelledby="features-heading" className="mx-auto w-full max-w-6xl px-5 pb-24">
          <FadeIn>
            <h2
              id="features-heading"
              className="text-center text-sm font-semibold tracking-[0.2em] text-primary-glow uppercase"
            >
              Features · 功能
            </h2>
          </FadeIn>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {FEATURES.map((feature, index) => (
              <FadeIn key={feature.title} delayMs={index * 120} className="h-full">
                <article className="h-full rounded-2xl border border-border bg-card p-7 transition-colors duration-300 hover:border-primary/60">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary-glow">
                    <feature.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-xl font-bold tracking-tight text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-primary-glow">({feature.subtitle})</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {feature.body}
                  </p>
                </article>
              </FadeIn>
            ))}
          </div>
        </section>
      </main>

      <footer className="relative border-t border-border">
        <p className="mx-auto w-full max-w-6xl px-5 py-8 text-center text-sm text-muted-foreground">
          © 2026 Flight Price Notifier
        </p>
      </footer>
    </div>
  );
}
