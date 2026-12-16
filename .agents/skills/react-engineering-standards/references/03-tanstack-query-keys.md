# TanStack Query & Mutation Architecture

## Centralized `QUERY_KEYS` Constant

In `acedemic-lms-frontend`, **do NOT create separate `queryKeys.ts` files or query key factories** in feature `api/` folders.
All query keys across all modules are maintained in:
`src/configs/querykey.ts` (`@/configs/querykey`).

---

## 1. Central Query Keys Definition

```typescript
// src/configs/querykey.ts
export const QUERY_KEYS = {
  TENANTS: "tenants",
  TENANTS_DROPDOWN: "tenants-dropdown",
  TENANT_DETAILS: "tenant_details",
  USERS: "users",
  AUTH_PROFILE: "auth-profile",
  ROLES: "roles",
  ROLE_DETAILS: "role-details",
  ROLE_PERMISSIONS: "role-permissions",
  // Append new module keys here
} as const;
```

---

## 2. Using Query Keys & `unwrapApiResponse` in Queries

```typescript
import { useQuery } from "@tanstack/react-query";
import { apiClient, unwrapApiResponse } from "@/lib/api-client";
import { QUERY_KEYS } from "@/configs/querykey";

export const useGetItems = (params?: GetItemsParams, options?: { enabled?: boolean }) => {
  return useQuery({
    queryKey: [QUERY_KEYS.ITEMS, params],
    queryFn: async () => {
      const res = await apiClient.get("/items", { params });
      return unwrapApiResponse<Item[]>(res);
    },
    enabled: options?.enabled,
  });
};
```

---

## 3. Cache Invalidation in Mutations

Use `useCustomMutation` from `@/hooks/use-custom-mutation`:

```typescript
import { useCustomMutation } from "@/hooks/use-custom-mutation";
import { QUERY_KEYS } from "@/configs/querykey";

export const useCreateItem = () => {
  return useCustomMutation({
    service: createItemApi,
    successTitle: "Item Created",
    successMessage: "Item created successfully!",
    queryKey: [[QUERY_KEYS.ITEMS]],
  });
};
```

---

## 4. Key Rules Summary
1. **Single Source of Truth**: All query keys belong in `src/configs/querykey.ts`.
2. **No Local Unwrappers**: Use `unwrapApiResponse` from `@/lib/api-client`.
3. **No Raw String Keys**: Always reference `QUERY_KEYS.*`.
4. **Ability-Gated Queries**: Pass `options?: { enabled?: boolean }` to hooks called conditionally based on CASL abilities.
