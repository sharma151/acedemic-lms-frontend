"use client";

import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useSession, getSessionState } from "@/lib/session";
import { getAuthMe } from "@/features/auth/api/auth";
import { QUERY_KEYS } from "@/configs/querykey";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient();
  const isInitializing = useSession((state) => state.isInitializing);
  const initialize = useSession((state) => state.initialize);
  const clearSession = useSession((state) => state.clearSession);

  useEffect(() => {
    let isMounted = true;

    const initAuth = async () => {
      try {
        const { token } = getSessionState();
        if (!token) {
          if (isMounted) initialize(null);
          return;
        }

        // Use React Query fetchQuery so Strict Mode & useGetProfile share one deduplicated request and cache
        const response = await queryClient.fetchQuery({
          queryKey: [QUERY_KEYS.AUTH_PROFILE],
          queryFn: getAuthMe,
          staleTime: 5 * 60 * 1000,
        });
        if (response?.success && response?.data && isMounted) {
          initialize(response.data); // response.data contains the user profile fields
        } else if (isMounted) {
          clearSession();
          initialize(null); // Just to clear initializing state
        }
      } catch (error) {
        if (isMounted) {
          clearSession();
          initialize(null);
          console.log("Error during auth initialization:", error);
        }
      }
    };

    const handleUnauthorized = () => {
      if (isMounted) {
        queryClient.removeQueries({ queryKey: [QUERY_KEYS.AUTH_PROFILE] });
        clearSession();
        window.location.href = "/login"; // Force full reload to clean any deep states
      }
    };

    window.addEventListener("auth:unauthorized", handleUnauthorized);

    initAuth();

    return () => {
      isMounted = false;
      window.removeEventListener("auth:unauthorized", handleUnauthorized);
    };
  }, [initialize, clearSession, queryClient]);

  if (isInitializing) {
    return null;
  }

  return <>{children}</>;
}
