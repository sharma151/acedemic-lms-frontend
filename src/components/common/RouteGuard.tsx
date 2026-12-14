"use client";

import React, { useEffect, useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSession } from "@/lib/session";
import { useAppAbility } from "@/components/providers/AbilityProvider";
import { tenantNavigation } from "@/components/layout/navigation";
import { RequiredAbility } from "@/components/layout/Sidebar";
import { Role } from "@/configs/constants";

const EXTRA_ROUTE_ABILITIES: Array<{
  prefix: string;
  requiredAbility: RequiredAbility | RequiredAbility[];
}> = [
  {
    prefix: "/users",
    requiredAbility: [
      { action: "create", subject: "User" },
      { action: "delete", subject: "User" },
      { action: "manage", subject: "User" },
    ],
  },
];

export function RouteGuard({
  children,
  portalRole = "tenant",
}: {
  children: React.ReactNode;
  portalRole?: "tenant" | "superadmin";
}) {
  const pathname = usePathname();
  const router = useRouter();
  const user = useSession((state) => state.user);
  const isInitializing = useSession((state) => state.isInitializing);
  const ability = useAppAbility();

  const isAuthorized = useMemo(() => {
    if (isInitializing || !user) return true;
    if (portalRole === "superadmin") return true;

    const rawRole = (user.role || "").toLowerCase();
    if (
      user.role === Role.SUPER_ADMIN ||
      rawRole === "super-admin" ||
      rawRole === "superadmin"
    ) {
      return true;
    }

    // Find matching route rule (preferring most specific longest prefix)
    const allRouteRules = [
      ...tenantNavigation
        .filter((item) => item.requiredAbility)
        .map((item) => ({
          prefix: item.href,
          requiredAbility: item.requiredAbility!,
        })),
      ...EXTRA_ROUTE_ABILITIES,
    ].sort((a, b) => b.prefix.length - a.prefix.length);

    const matchedRule = allRouteRules.find((rule) =>
      pathname.startsWith(rule.prefix),
    );

    if (!matchedRule) return true;

    const req = matchedRule.requiredAbility;
    if (Array.isArray(req)) {
      return req.some((r) => ability.can(r.action, r.subject));
    }
    return ability.can(req.action, req.subject);
  }, [isInitializing, user, portalRole, pathname, ability]);

  useEffect(() => {
    if (!isInitializing && user && !isAuthorized) {
      router.replace("/unauthorized");
    }
  }, [isInitializing, user, isAuthorized, router]);

  if (!isAuthorized) {
    return null;
  }

  return <>{children}</>;
}
