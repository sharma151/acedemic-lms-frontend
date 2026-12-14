"use client";

import React, { useMemo } from "react";
import {
  AbilityProvider as CaslAbilityProvider,
  Can,
  useAbility as useCaslAbility,
} from "@casl/react";
import { useSession } from "@/lib/session";
import { AppAbility, createAppAbility } from "@/lib/ability";
import { Role } from "@/configs/constants";

export { Can };

export function useAppAbility(): AppAbility {
  return useCaslAbility() as AppAbility;
}

export function AbilityProvider({ children }: { children: React.ReactNode }) {
  const user = useSession((state) => state.user);

  const ability = useMemo(() => {
    if (Array.isArray(user?.rules) && user.rules.length > 0) {
      return createAppAbility(user.rules);
    }

    if (
      user?.role === Role.SUPER_ADMIN ||
      user?.role?.toLowerCase() === "super-admin"
    ) {
      return createAppAbility([{ action: "manage", subject: "all" }]);
    }

    return createAppAbility([]);
  }, [user?.rules, user?.role]);

  return (
    <CaslAbilityProvider value={ability}>
      {children}
    </CaslAbilityProvider>
  );
}
