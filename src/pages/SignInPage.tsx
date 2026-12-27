import { AuthForm } from "@/components/AuthForm";
import { usePageMeta } from "@/hooks/usePageMeta";

export function SignInPage() {
  usePageMeta({
    title: "登入 Sign in — Flight Price Notifier",
    description: "登入 Flight Price Notifier，查看你的航線追蹤。",
    twitterCard: "summary",
  });

  return <AuthForm mode="signin" />;
}
