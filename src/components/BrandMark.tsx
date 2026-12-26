import { Link } from "@tanstack/react-router";
import { Send } from "lucide-react";

export function BrandMark() {
  return (
    <Link to="/" className="flex min-w-0 items-center gap-2.5">
      <span className="bg-gradient-primary flex size-8 shrink-0 items-center justify-center rounded-lg text-primary-foreground">
        <Send className="size-4" aria-hidden="true" />
      </span>
      <span className="truncate text-sm font-semibold tracking-tight text-foreground sm:text-base">
        Flight Price Notifier
      </span>
    </Link>
  );
}
