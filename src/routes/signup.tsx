import { createFileRoute } from "@tanstack/react-router";

import { AuthForm } from "@/components/AuthForm";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "註冊 Sign up — Flight Price Notifier" },
      { name: "description", content: "建立帳號，機票降到你的目標價就收到 email 通知。" },
      { property: "og:title", content: "註冊 Sign up — Flight Price Notifier" },
      { property: "og:description", content: "建立帳號，機票降到你的目標價就收到 email 通知。" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SignUpPage,
});

function SignUpPage() {
  return <AuthForm mode="signup" />;
}
