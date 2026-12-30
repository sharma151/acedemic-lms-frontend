<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# React Engineering Standards & Guidelines (`acedemic-lms-frontend`)

These guidelines apply whenever writing, modifying, refactoring, or reviewing code in `acedemic-lms-frontend`. Full references live in `.agents/skills/react-engineering-standards/`.

## 1. Component & Helper Reusability (Anti-Duplication)
- **Inspect Before Creating**: Always check `src/components/ui/`, `src/components/common/`, and `src/hooks/` before introducing a new component or hook.
- **Composition & Extension**: Follow the 70% rule — extend existing shadcn/Radix components via props, `cva` variants, or composition instead of creating clone components.
- **Shared Helpers**: Reuse `unwrapApiResponse` (`@/lib/api-client`), `useAssignedClasses` (`@/hooks/use-assigned-classes`), `isSuperAdminRole` / `isInstitutionAdminRole` (`@/configs/constants`), and `useDebounce` (`@/hooks/use-debounce`).

## 2. Design System & Styling Tokens
- **Zero Raw Hex/RGB/HSL Values**: Never hardcode colors (e.g. `#1e293b`, `rgb(...)`) in styles or classes.
- **Tailwind Tokens**: Use semantic tokens defined in `src/app/globals.css` (`bg-background`, `text-foreground`, `bg-card`, `text-muted-foreground`, `border-border`, `bg-primary`). Pair status colors with `dark:` variants.

## 3. TanStack Query & Mutation Architecture
- **Centralized `QUERY_KEYS` Constant**: Maintain all query keys in `@/configs/querykey` (`src/configs/querykey.ts`). Do NOT create separate `queryKeys.ts` files in feature `api/` folders or use raw inline string keys.
- **Response Unwrapping**: Use `unwrapApiResponse<T>` from `@/lib/api-client`.
- **Mutations**: Use `useCustomMutation` from `@/hooks/use-custom-mutation` with `queryKey` invalidation.

## 4. Vertical Slice Feature Structure
- Group domain code under `src/features/<feature-name>/`:
  - `api/`: Axios calls, TanStack query hooks, and mutation hooks.
  - `components/`: Feature-specific components (keep Next.js pages in `src/app/` thin).
  - `hooks/`: Feature-specific custom hooks.
  - `schemas/`: Zod validation schemas (**single source of truth** via `z.infer<typeof schema>`).
  - `types/`: Pure TypeScript interfaces/types without runtime validation.

## 5. CASL RBAC & Role Scoping (`@casl/react`)
- Enforce UI permissions with `<Can I="..." a="...">` / `useAppAbility()` from `@/components/providers/AbilityProvider` or `<PermissionGate>` / `usePermissions()`.
- Configure route access in `src/components/layout/navigation.ts` (`requiredAbility`, using `unconditionalOnly: true` for directory routes like `/students`).
- Gate restricted API queries with `enabled: ability.can(...)` so unauthorized roles do not trigger 403 requests.

## 6. Clean Code, Accessibility & Verification
- **Keep Components Focused**: Target <150–200 lines per component; extract filter bars and fieldsets into sub-components.
- **No Dead Code**: Zero unused imports, `any` types, dead code, or `console.log` statements; clean up timers/listeners in `useEffect`.
- **Accessibility (WCAG 2.1 AA)**: Provide `aria-label` or `sr-only` on icon buttons, use semantic HTML (`<button>`, `<nav>`, `<main>`), visible focus rings, and `<FormItem>`/`<FormLabel>`.
- **Linting, Duplication & Testing (80% Coverage)**:
  - Run `npm run lint` (`eslint --max-warnings=0`) and `npm run lint:dup` (`jscpd` < 3% duplication).
  - Write colocated Vitest + React Testing Library tests (`*.test.ts`/`*.test.tsx`) and verify `npm run test:coverage` meets **>= 80%** thresholds.
  - Pre-commit hooks (`.husky/pre-commit`) run `lint-staged`, `lint:dup`, and `tsc --noEmit` automatically.
- **Build Check**: Run `npm run build` after edits to verify TypeScript and Next.js compilation.
