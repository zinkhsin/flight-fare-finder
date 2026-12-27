import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { Outlet, ScrollRestoration, useRevalidator } from "react-router";

import { Toaster } from "@/components/ui/sonner";
import { SESSION_USER_KEY } from "@/hooks/useSessionUser";
import { supabase } from "@/integrations/supabase/client";

export function RootLayout() {
  const queryClient = useQueryClient();
  const { revalidate } = useRevalidator();

  // The single auth listener: keeps pages and the header in step with sign-in and sign-out.
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      if (event === "SIGNED_OUT") queryClient.setQueryData(SESSION_USER_KEY, null);
      void revalidate();
      if (event !== "SIGNED_OUT") void queryClient.invalidateQueries();
    });
    return () => data.subscription.unsubscribe();
  }, [revalidate, queryClient]);

  return (
    <>
      <Outlet />
      <Toaster />
      <ScrollRestoration />
    </>
  );
}
