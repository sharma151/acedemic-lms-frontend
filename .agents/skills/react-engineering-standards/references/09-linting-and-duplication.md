# Linting, Duplication Detection & Pre-Commit Hooks

Every commit and pull request must pass ESLint, code duplication checks, TypeScript type-checking, and related Vitest tests.

## 1. ESLint (Zero Errors, Zero Warnings)
- Command: `npm run lint` (`eslint --max-warnings=0`).
- **No `any`**: Use explicit interfaces, generics, or `unknown` with type narrowing instead of `any`.
- **No Unused Code**: Remove unused imports, variables, and dead code.
- **React 19 / Compiler Rules**:
  - Do not call `setState` synchronously inside `useEffect`; prefer derived `useMemo` state or keyed inner components.
  - Use `useWatch` instead of `form.watch()` with React Hook Form.
  - Escape quotes in JSX (`&quot;`, `&apos;`) and keep `useMemo`/`useEffect` dependency arrays complete.

## 2. Code Duplication Detection (`jscpd`)
- Command: `npm run lint:dup` (`jscpd --config jscpd.json src`).
- Threshold: Maximum **3%** duplicated lines across analyzed files (`minLines: 8`, `minTokens: 60`).
- When `jscpd` flags repeated JSX or logic (such as modal footers, filter bars, or response mappers), extract a shared helper or component (e.g., `<DialogSubmitFooter />` in `@/components/common/DialogSubmitFooter`).

## 3. Husky & `lint-staged` Pre-Commit Hook
- `.husky/pre-commit` automatically runs before every `git commit`:
  1. `npx lint-staged` — runs `eslint --max-warnings=0` and `vitest related --run` on staged `*.{ts,tsx,js,jsx}` files.
  2. `npm run lint:dup` — verifies duplication remains under the 3% threshold.
  3. `npx tsc --noEmit` — verifies zero TypeScript errors.
- Never bypass pre-commit hooks with `--no-verify`.
