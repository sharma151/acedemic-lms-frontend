---
name: react-engineering-standards
description: >-
  Use this skill whenever building, modifying, refactoring, or reviewing React components,
  hooks, queries, mutations, or feature slices in the acedemic-lms-frontend repository.
  Enforces shadcn/ui component reusability, semantic styling tokens, centralized QUERY_KEYS
  from @/configs/querykey, vertical slice architecture, CASL RBAC enforcement, clean code
  standards, and WCAG 2.1 AA accessibility guidelines.
---

# React Engineering Standards (acedemic-lms-frontend)

This skill provides step-by-step procedures and architectural rules for building, refactoring, and reviewing frontend features in `acedemic-lms-frontend` (Next.js App Router + TypeScript + Tailwind CSS v4 + TanStack Query + CASL RBAC).

---

## 7-Phase Execution Workflow

```mermaid
graph TD
    A[1. Inspect & Locate] --> B[2. Design & Styling Tokens]
    B --> C[3. TanStack Query & Server State]
    C --> D[4. Implementation & Decomposition]
    D --> E[5. CASL RBAC & Role Scoping]
    E --> F[6. Clean Code & Accessibility Audit]
    F --> G[7. Pre-Completion Checklist Verification]
```

### Phase 1: Inspect & Locate (Anti-Duplication)
1. Before writing any new UI element or atom, inspect existing primitives in `src/components/ui/` and `src/components/common/`, plus shared hooks in `src/hooks/`.
2. Follow the **70% rule**: If an existing component satisfies ~70% of requirements, extend it using `cva` variants, props, or compound composition.
3. Detailed guide: [Component Reusability & shadcn Guide](./references/01-component-reusability.md)

### Phase 2: Design & Styling Tokens
1. **Zero Raw Color Rule**: Prohibit hardcoded hex codes (`#...`), `rgb(...)`, or `hsl(...)` in JSX or inline styles.
2. Use semantic tokens defined in `src/app/globals.css` and Tailwind v4 (`bg-background`, `text-foreground`, `bg-card`, `text-muted-foreground`, `border-border`, `bg-primary`, etc.).
3. Ensure full dark mode compatibility (`dark:` variants or CSS variable theme layers).
4. Detailed guide: [Styling & Design Tokens Guide](./references/02-styling-and-tokens.md)

### Phase 3: TanStack Query & Server State
1. **Centralized `QUERY_KEYS` Constant**: Maintain all query keys in `@/configs/querykey` (`src/configs/querykey.ts`).
2. **No Separate Query Keys in API**: Do NOT create separate `queryKeys.ts` files or query key factories in feature `api/` folders.
3. **Response Unwrapping**: Use `unwrapApiResponse<T>` from `@/lib/api-client` instead of creating local `unwrapResponse` / `unwrapData` helpers.
4. **Mutations**: Wrap mutations using `@/hooks/use-custom-mutation` and provide `queryKey: [[QUERY_KEYS.MODULE]]` for cache invalidation.
5. Detailed guide: [TanStack Query & Mutation Guide](./references/03-tanstack-query-keys.md)
6. Working template: [Query Keys Constant Example](./examples/query-keys.example.ts)

### Phase 4: Implementation & Vertical Slice Decomposition
1. Place domain code in feature slices: `src/features/<feature-name>/{api,components,hooks,schemas,types,utils}`.
2. **Schemas as Source of Truth**: Define runtime Zod validation schemas in `schemas/`, and infer types using `z.infer<typeof schema>`. Reserve `types/` for pure interfaces.
3. **Cognitive Limits**: Keep components focused and readable (target under 150-200 lines). Decompose large forms, filter bars, or tables into focused sub-components.
4. Detailed guide: [Directory Structure Guide](./references/04-directory-structure.md)

### Phase 5: CASL RBAC & Role Scoping
1. Use `<Can I="..." a="...">` / `useAppAbility()` from `@/components/providers/AbilityProvider` (or `PermissionGate` / `usePermissions`) for UI action and tab gating.
2. Never hardcode role-string checks (`rawRole.includes(...)`) when a CASL ability check applies; use `isSuperAdminRole` / `isInstitutionAdminRole` from `@/configs/constants` and `useAssignedClasses` from `@/hooks/use-assigned-classes`.
3. Gate background queries with `enabled: canRead...` so unauthorized roles do not trigger 403 requests.
4. Detailed guide: [CASL RBAC & Route Guard Guide](./references/05-rbac-and-casl.md)

### Phase 6: Clean Code, Linting, Duplication & Accessibility (a11y) Audit
1. Zero dead code, zero unused imports, zero `any` types, zero lingering `console.log` statements, and proper `useEffect` cleanups.
2. Enforce `npm run lint` (`eslint --max-warnings=0`) and `npm run lint:dup` (`jscpd` < 3% threshold).
3. WCAG 2.1 AA Compliance: `aria-label` or `sr-only` on icon-only buttons, semantic HTML (`<button>`, `<nav>`, `<main>`), visible focus rings, and labeled form controls (`FormItem`/`FormLabel`).
4. Detailed guides: [Clean Code & a11y Standards](./references/06-clean-code-and-a11y.md) & [Linting & Duplication Guide](./references/09-linting-and-duplication.md)

### Phase 7: Testing (80% Coverage) & Pre-Completion Verification
1. Write colocated Vitest + React Testing Library tests (`*.test.ts` / `*.test.tsx`) using `renderWithProviders` from `@/test/test-utils`.
2. Ensure `npm run test:coverage` passes the **80%** coverage thresholds (`lines`, `branches`, `functions`, `statements`).
3. Detailed guide: [Testing & Coverage Standards](./references/08-testing-and-coverage.md) | Example: [Colocated Test Example](./examples/colocated-test.example.test.tsx)
4. Verify all items in [Pre-Completion Checklist](./references/07-execution-checklist.md) and ensure `.husky/pre-commit` passes (`lint-staged`, `lint:dup`, `tsc --noEmit`).
