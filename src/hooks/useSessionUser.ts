import { useQuery } from "@tanstack/react-query";

import { supabase } from "@/integrations/supabase/client";

export const SESSION_USER_KEY = ["auth", "session-user"] as const;

/** Who is signed in on this device, for showing the right header control. Not an access check. */
export function useSessionUser() {
  const { data } = useQuery({
    queryKey: SESSION_USER_KEY,
    queryFn: async () => {
      const { data: sessionData } = await supabase.auth.getSession();
      const user = sessionData.session?.user;
      return user ? { id: user.id, email: user.email ?? "" } : null;
    },
    staleTime: 0,
  });
  return data ?? null;
}
