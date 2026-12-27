import { createBrowserRouter, redirect, type RouteObject } from "react-router";

import { AuthenticatedLayout, type AuthenticatedContext } from "@/components/AuthenticatedLayout";
import { RootLayout } from "@/components/RootLayout";
import { supabase } from "@/integrations/supabase/client";
import { DashboardPage } from "@/pages/DashboardPage";
import { ErrorPage } from "@/pages/ErrorPage";
import { LandingPage } from "@/pages/LandingPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { SignInPage } from "@/pages/SignInPage";
import { SignUpPage } from "@/pages/SignUpPage";

// Gate for every signed-in page. Runs again whenever the auth listener revalidates.
async function requireUser(): Promise<AuthenticatedContext> {
  const { data } = await supabase.auth.getUser();
  if (!data.user) throw redirect("/auth");
  return { user: data.user };
}

export const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <></>,
    children: [
      { index: true, element: <LandingPage /> },
      { path: "auth", element: <SignInPage /> },
      { path: "signup", element: <SignUpPage /> },
      {
        loader: requireUser,
        element: <AuthenticatedLayout />,
        children: [{ path: "app", element: <DashboardPage /> }],
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
];

export const createAppRouter = () => createBrowserRouter(routes);
