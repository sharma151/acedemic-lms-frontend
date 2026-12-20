/**
 * Example: Centralized QUERY_KEYS Constant Pattern
 * Central file location: src/configs/querykey.ts
 */

export const QUERY_KEYS = {
  TENANTS: "tenants",
  TENANTS_DROPDOWN: "tenants-dropdown",
  ROLES: "roles",
  ROLE_DETAILS: "role-details",
  ROLE_PERMISSIONS: "role-permissions",
} as const;

// In feature query hooks (e.g. src/features/roles/api/roles.ts):
//
// useQuery({
//   queryKey: [QUERY_KEYS.ROLES, params],
//   queryFn: () => getRoles(params),
//   enabled: options?.enabled,
// });
//
// In mutations:
//
// useCustomMutation({
//   service: createRoleApi,
//   queryKey: [[QUERY_KEYS.ROLES]],
//   successTitle: "Role Created",
//   successMessage: "Role created successfully!",
// });
