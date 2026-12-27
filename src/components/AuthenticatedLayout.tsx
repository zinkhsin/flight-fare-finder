import type { User } from "@supabase/supabase-js";
import { Outlet, useLoaderData } from "react-router";

export interface AuthenticatedContext {
  user: User;
}

export function AuthenticatedLayout() {
  const { user } = useLoaderData<AuthenticatedContext>();
  return <Outlet context={{ user } satisfies AuthenticatedContext} />;
}
