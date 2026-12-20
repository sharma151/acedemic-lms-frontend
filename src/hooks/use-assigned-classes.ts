"use client";

import { useMemo } from "react";
import { useSession, getAssignedClasses } from "@/lib/session";
import type { AssignedClassInfo } from "@/features/auth/api/auth";

export function useAssignedClasses(): AssignedClassInfo[] {
  const assignedClass = useSession((s) => s.user?.assignedClass);
  const assignedClasses = useSession((s) => s.user?.assignedClasses);

  return useMemo(
    () => getAssignedClasses({ assignedClass, assignedClasses }),
    [assignedClass, assignedClasses],
  );
}
