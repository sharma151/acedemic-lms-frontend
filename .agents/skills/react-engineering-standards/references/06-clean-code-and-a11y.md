# Clean Code & Accessibility (WCAG 2.1 AA)

## 1. Clean Code & Complexity Limits

- **Focused Components**: Keep components concise (target under 150-200 lines). When a form, table, or view grows large, extract focused sub-components (e.g., `ScheduleFilterBar.tsx`, `ClassRegisterFilterBar.tsx`, `ParentStudentFields.tsx`).
- **Dead Code & Cleanup**: No unused imports, dead variables, or lingering `console.log` statements.
- **Side Effect Cleanup**: Return cleanup functions in `useEffect` when setting timers or registering `window`/`document` event listeners.
- **Pragmatic TypeScript**: Prefer explicit types, generics, and `unknown` with narrowing; avoid over-engineering.

---

## 2. Accessibility Guidelines (WCAG 2.1 AA)

- **Accessible Names**: Icon-only buttons must have `aria-label` or `<span className="sr-only">`.
- **Semantic HTML**: Use `<button type="button">`, `<nav>`, `<main>`, `<section>` instead of clickable `<div>` elements.
- **Keyboard Focus**: Preserve visible focus rings (`focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`).
- **Form Labels**: Associate inputs with labels using `<FormItem>` / `<FormLabel>` or `htmlFor`.
