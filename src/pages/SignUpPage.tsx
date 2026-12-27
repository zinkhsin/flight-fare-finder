import { AuthForm } from "@/components/AuthForm";
import { usePageMeta } from "@/hooks/usePageMeta";

export function SignUpPage() {
  usePageMeta({
    title: "註冊 Sign up — Flight Price Notifier",
    description: "建立帳號，機票降到你的目標價就收到 email 通知。",
    twitterCard: "summary",
  });

  return <AuthForm mode="signup" />;
}
