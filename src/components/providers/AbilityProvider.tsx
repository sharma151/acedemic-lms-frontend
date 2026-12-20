"use client";

import React, { useMemo } from "react";
import {
  AbilityProvider as CaslAbilityProvider,
  Can,
  useAbility as useCaslAbility,
} from "@casl/react";
import { useSession } from "@/lib/session";
import { AppAbility, createAppAbility } from "@/lib/ability";
import { isSuperAdminRole } from "@/configs/constants";

export { Can };

export function useAppAbility(): AppAbility {
  return useCaslAbility() as AppAbility;
}

export function AbilityProvider({ children }: { children: React.ReactNode }) {
  const userRules = useSession((state) => state.user?.rules);
  const userRole = useSession((state) => state.user?.role);

  const ability = useMemo(() => {
    if (Array.isArray(userRules) && userRules.length > 0) {
      return createAppAbility(userRules);
    }

    if (isSuperAdminRole(userRole)) {
      return createAppAbility([{ action: "manage", subject: "all" }]);
    }

    return createAppAbility([]);
  }, [userRules, userRole]);

  return (
    <CaslAbilityProvider value={ability}>
      {children}
    </CaslAbilityProvider>
  );
}
