"use client";

import { useMemo } from "react";
import { useSession } from "@/lib/session";
import { Role } from "@/configs/constants";
import { useAppAbility } from "@/components/providers/AbilityProvider";

export function usePermissions() {
  const user = useSession((state) => state.user);
  const isInitializing = useSession((state) => state.isInitializing);
  const ability = useAppAbility();

  const isSuperAdmin = useMemo(() => {
    const rawRole = (user?.role || "").toLowerCase();
    return (
      user?.role === Role.SUPER_ADMIN ||
      rawRole === "super-admin" ||
      rawRole === "superadmin" ||
      rawRole === "super admin"
    );
  }, [user?.role]);

  const isInstitutionAdmin = useMemo(() => {
    const rawRole = (user?.role || "").toLowerCase();
    return (
      user?.role === Role.INSTITUTION_ADMIN ||
      rawRole === "institution admin" ||
      rawRole === "institution-admin" ||
      rawRole === "admin"
    );
  }, [user?.role]);

  /**
   * Check if user has a specific CASL ability or permission string.
   * Supports:
   * - can("read", "Class")
   * - can("read:Class")
   * - can("super-admin") (legacy role check)
   */
  const can = (actionOrCode: string, subject?: string): boolean => {
    if (!user) return false;
    if (isSuperAdmin) return true;

    if (subject) {
      return ability.can(actionOrCode, subject);
    }

    if (actionOrCode.includes(":")) {
      const [action, itemSubject] = actionOrCode.split(":");
      return ability.can(action, itemSubject);
    }

    // Legacy role-string match (e.g. "super-admin")
    if (
      user.role === actionOrCode ||
      user.role?.toLowerCase() === actionOrCode.toLowerCase()
    ) {
      return true;
    }

    return ability.can(actionOrCode, "all");
  };

  /**
   * Check if user has at least one of the specified permissions ("action:subject")
   */
  const canAny = (permissionCodes: string[]): boolean => {
    return permissionCodes.some((code) => can(code));
  };

  /**
   * Check if user has all of the specified permissions ("action:subject")
   */
  const canAll = (permissionCodes: string[]): boolean => {
    return permissionCodes.every((code) => can(code));
  };

  return {
    ability,
    rules: user?.rules || [],
    can,
    canAny,
    canAll,
    isLoading: isInitializing,
    isSuperAdmin,
    isInstitutionAdmin,
    role: user?.role,
    roleId: user?.roleId,
  };
}
