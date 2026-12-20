# Component Reusability & shadcn/ui First (Anti-Duplication)

## Principle: Check Before Creating

Before writing any new TSX element, hook, or UI atom, inspect the repository for existing implementations in:
- `src/components/ui/` (shadcn/Radix base primitives)
- `src/components/common/` (shared application-level components: `PermissionGate.tsx`, `RouteGuard.tsx`)
- `src/hooks/` (`use-custom-mutation.ts`, `use-debounce.ts`, `use-disclosure.ts`, `use-filter-search.tsx`, `use-format-date.ts`, `use-permissions.ts`, `use-assigned-classes.ts`, `use-query-params.ts`)

### Existing UI Primitives in `src/components/ui/`
- **Buttons & Navigation**: `button.tsx`, `pagination.tsx`, `logout-button.tsx`
- **Surfaces & Layout**: `card.tsx`, `sheet.tsx`, `sidebar.tsx`, `separator.tsx`, `tabs.tsx`
- **Overlays & Dialogs**: `dialog.tsx`, `confirm-dialog.tsx`, `dropdown-menu.tsx`, `tooltip.tsx`
- **Form Controls**: `input.tsx`, `textarea.tsx`, `select.tsx`, `switch.tsx`, `form.tsx`, `label.tsx`
- **Feedback & Data Display**: `alert.tsx`, `avatar.tsx`, `badge.tsx`, `chart.tsx`, `data-table.tsx`, `skeleton.tsx`, `table.tsx`, `notifications.ts`

---

## The 70% Composition Rule

If an existing component covers ~70% of the required functionality:
1. **Extend via Props**: Add optional configuration props (e.g. `size`, `variant`, `disabled`).
2. **Add CVA Variants**: Use `class-variance-authority` (`cva`) to define additional styling variants.
3. **Use Compound Patterns**: Compose with Radix/shadcn subcomponents (`DialogTrigger`, `DialogContent`, `CardHeader`, `CardContent`).

---

## Prohibited Patterns (Anti-Duplication)

- ❌ **Do not create clone components**:
  - `CustomCard.tsx` ➔ Use `Card`, `CardHeader`, `CardContent` from `@/components/ui/card`.
  - `NewModal.tsx` ➔ Use `Dialog` or `ConfirmDialog` from `@/components/ui/dialog` / `@/components/ui/confirm-dialog`.
  - `MySelect.tsx` ➔ Use `Select` from `@/components/ui/select`.
  - `CustomButton.tsx` ➔ Add a variant to `Button` in `@/components/ui/button`.
- ❌ **Do not duplicate shared hooks or helpers**:
  - Use `unwrapApiResponse` from `@/lib/api-client` instead of local `unwrapResponse`.
  - Use `useAssignedClasses` from `@/hooks/use-assigned-classes` instead of re-merging `assignedClass` / `assignedClasses`.
  - Use `isSuperAdminRole` / `isInstitutionAdminRole` from `@/configs/constants`.
