# Pre-Completion Execution Checklist

Before declaring any feature, refactor, or bug fix complete in `acedemic-lms-frontend`, verify:

- [ ] **1. Component & Helper Reusability**:
  - Checked `src/components/ui/`, `src/components/common/`, and `src/hooks/` before creating new components or hooks.
  - Reused `unwrapApiResponse` (`@/lib/api-client`), `useAssignedClasses` (`@/hooks/use-assigned-classes`), and `isSuperAdminRole` (`@/configs/constants`).

- [ ] **2. Design Tokens & Styling**:
  - Zero hardcoded hex (`#...`), `rgb`, or `hsl` values in JSX or inline styles.
  - Semantic Tailwind tokens used (`bg-background`, `text-foreground`, `border-border`, `text-muted-foreground`).

- [ ] **3. TanStack Query Keys**:
  - Query keys reference `QUERY_KEYS` from `@/configs/querykey`.
  - No separate `queryKeys.ts` files or raw inline query key strings.
  - Mutations use `useCustomMutation` with `queryKey` invalidation.

- [ ] **4. Feature Slice Placement**:
  - Files placed in `src/features/<feature-name>/{api,components,hooks,schemas,types}`.
  - Zod schemas in `schemas/` export inferred types via `z.infer`.

- [ ] **5. CASL RBAC & Query Gating**:
  - UI actions gated with `<Can>` or `PermissionGate`; routes configured in `navigation.ts`.
  - Restricted API queries gated with `enabled: ability.can(...)`.

- [ ] **6. Clean Code, Linting, Duplication & Build Verification**:
  - No unused imports, `any` types, dead code, or `console.log` statements.
  - `npm run lint` passes with 0 errors and 0 warnings.
  - `npm run lint:dup` passes (`jscpd` duplication < 3%).
  - `npm run test:coverage` passes with >= 80% coverage across statements, branches, functions, and lines.
  - `npm run build` passes with zero TypeScript or compilation errors.

- [ ] **7. Accessibility (WCAG 2.1 AA)**:
  - Icon buttons have `aria-label` or `sr-only`.
  - Semantic interactive tags (`<button>`, `<nav>`) and labeled form controls used.
