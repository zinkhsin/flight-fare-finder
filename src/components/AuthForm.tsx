import { useQueryClient } from "@tanstack/react-query";
import { Link, Navigate, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { BrandMark } from "@/components/BrandMark";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SESSION_USER_KEY, useSessionUser } from "@/hooks/useSessionUser";
import { supabase } from "@/integrations/supabase/client";

interface AuthFormProps {
  mode: "signin" | "signup";
}

const COPY = {
  signin: {
    title: "登入 Sign in",
    subtitle: "歡迎回來，登入後查看你的航線追蹤。",
    submit: "Sign in / 登入",
    busy: "登入中…",
    switchText: "還沒有帳號？",
    switchLabel: "註冊 Sign up",
  },
  signup: {
    title: "註冊 Sign up",
    subtitle: "建立帳號，機票降價第一時間通知你。",
    submit: "Sign up / 註冊",
    busy: "建立帳號中…",
    switchText: "已經有帳號？",
    switchLabel: "登入 Sign in",
  },
} as const;

export function AuthForm({ mode }: AuthFormProps) {
  const copy = COPY[mode];
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const sessionUser = useSessionUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  if (sessionUser && !busy) return <Navigate to="/app" replace />;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      const credentials = { email: email.trim(), password };
      const { data, error: authError } =
        mode === "signin"
          ? await supabase.auth.signInWithPassword(credentials)
          : await supabase.auth.signUp({
              ...credentials,
              options: { emailRedirectTo: window.location.origin },
            });
      if (authError) {
        setError(authError.message);
        return;
      }
      if (!data.session) {
        setNotice("請到信箱點擊確認連結後再登入。Check your email to confirm your account.");
        return;
      }
      await queryClient.invalidateQueries({ queryKey: SESSION_USER_KEY });
      await navigate({ to: "/app" });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <div className="bg-glow pointer-events-none absolute inset-x-0 top-0 h-96" aria-hidden="true" />
      <header className="relative mx-auto flex w-full max-w-6xl items-center px-5 py-5">
        <BrandMark />
      </header>
      <main className="relative flex flex-1 items-center justify-center px-5 pb-16">
        <div className="animate-rise w-full max-w-sm rounded-2xl border border-border bg-card p-7 shadow-glow">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">{copy.title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{copy.subtitle}</p>
          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="user@example.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">密碼 Password</Label>
              <Input
                id="password"
                type="password"
                autoComplete={mode === "signin" ? "current-password" : "new-password"}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {error ? (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            ) : null}
            {notice ? (
              <p role="status" className="text-sm text-primary-glow">
                {notice}
              </p>
            ) : null}
            <Button type="submit" className="w-full" disabled={busy}>
              {busy ? copy.busy : copy.submit}
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            {copy.switchText}{" "}
            <Link
              to={mode === "signin" ? "/signup" : "/auth"}
              className="font-medium text-primary-glow underline-offset-4 hover:underline"
            >
              {copy.switchLabel}
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
