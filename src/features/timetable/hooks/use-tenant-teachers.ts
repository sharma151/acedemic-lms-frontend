"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSession } from "@/lib/session";
import { getTenantById } from "@/features/tenants/api/tenants";
import { QUERY_KEYS } from "@/configs/querykey";

export function useTenantTeachers() {
  const tenantId = useSession((s) => s.tenantId);
  const { data: tenantResponse } = useQuery({
    queryKey: [QUERY_KEYS.TENANT_DETAILS, tenantId],
    queryFn: () => getTenantById(tenantId!),
    enabled: !!tenantId,
  });

  return useMemo(
    () => tenantResponse?.data?.users?.teachers || [],
    [tenantResponse],
  );
}
