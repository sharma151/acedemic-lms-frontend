# CASL RBAC & Role Scoping (`@casl/react`)

## 1. Source of Truth: `/api/v1/auth/me` `rules`

User permissions are received as CASL `rules` in `/api/v1/auth/me` and managed by `AbilityProvider` (`src/components/providers/AbilityProvider.tsx`) via `createAppAbility` (`src/lib/ability.ts`).

- **Declarative UI Gating**: Use `<Can I="create" a="Class">` from `@/components/providers/AbilityProvider` or `<PermissionGate action="create" subject="Class">` from `@/components/common/PermissionGate`.
- **Imperative Checks**: Use `const ability = useAppAbility()` or `const { can } = usePermissions()`.

---

## 2. Sidebar & Route Guarding

- **Navigation**: Define `requiredAbility` on every route in `src/components/layout/navigation.ts`.
- **Directory vs. Own-Record Rules**: For directory routes like `/students`, use `unconditionalOnly: true` in `RequiredAbility`. `canAccessAbility` in `src/lib/ability.ts` allows tenant-wide `{ tenantId }` conditions (Institution Admin) while blocking own-record `{ userId }` conditions (Student).
- **Route Protection**: `RouteGuard` (`src/components/common/RouteGuard.tsx`) automatically redirects unauthorized direct URL access to `/unauthorized`.

---

## 3. Query & Dropdown Scoping

- **Gate Unauthorized Queries**: Pass `enabled: ability.can(...)` to hooks that call restricted endpoints (e.g., `useGetRoles` requires `manage Role`, `useGetClassSections` requires `read Class`, `useTenantsDropdown` requires `isSuperAdmin`).
- **Role-Scoped Assigned Classes**: Use `useAssignedClasses()` (`@/hooks/use-assigned-classes`) to read `assignedClass` / `assignedClasses` from `/auth/me` for Students and Teachers instead of fetching institution-wide lists.
