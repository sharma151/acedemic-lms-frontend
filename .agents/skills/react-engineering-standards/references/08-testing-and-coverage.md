# Testing & 80% Coverage Standards (Vitest + React Testing Library)

All new features, hooks, schemas, utilities, and bug fixes must include colocated unit or component tests (`*.test.ts` / `*.test.tsx`) using **Vitest** and **React Testing Library**.

## 1. Test Stack & Commands
- `npm run test` — Run all Vitest tests once (`vitest run`).
- `npm run test:watch` — Run Vitest in watch mode during development.
- `npm run test:coverage` — Run tests with `@vitest/coverage-v8` and enforce **80%** minimum thresholds for `lines`, `branches`, `functions`, and `statements` (configured in `vitest.config.ts`).

## 2. Shared Test Setup & Wrappers
- **Global Setup**: `src/test/setup.ts` configures `@testing-library/jest-dom/vitest`, automatic `cleanup()`, `next/navigation` (`mockRouter`), `window.matchMedia`, and `ResizeObserver`.
- **Provider Wrapper**: Use `renderWithProviders(ui, { rules, ability })` from `@/test/test-utils` when testing components that rely on TanStack Query (`QueryClientProvider`) or CASL RBAC (`AbilityProvider`).

## 3. What to Test
1. **Zod Schemas (`schemas/*.ts`)**: Verify valid payloads, invalid/missing fields, and custom `.refine` / `.superRefine` rules.
2. **Pure Utilities & Mappers (`utils/*.ts`, `lib/*.ts`)**: Test edge cases, null/undefined handling, and transformations.
3. **API Clients & Hooks (`api/*.ts`, `hooks/*.ts`)**: Mock `@/lib/api-client` with `vi.mock` (never hit live network endpoints in unit tests) and verify request params, response unwrapping, and error branches.
4. **Components & Guards (`components/*.tsx`)**: Assert accessible roles/labels (`getByRole`, `getByText`), user interactions (`fireEvent` / `userEvent`), loading/empty states, and CASL permission gating.
