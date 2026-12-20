# Feature-Based Directory Structure (Vertical Slices)

## Vertical Slice Organization

Group domain code under `src/features/<feature-name>/` while keeping Next.js App Router pages thin in `src/app/`.

```text
src/
├── app/                       # Next.js App Router pages ((auth), (tenant-portal), (super-admin))
├── features/
│   └── [feature-name]/
│       ├── api/               # Axios calls, TanStack query hooks, mutation hooks
│       ├── components/        # Feature-specific presentational & container components
│       ├── hooks/             # Feature-specific state/lifecycle hooks
│       ├── schemas/           # Zod validation schemas (Single Source of Truth)
│       ├── types/             # Domain TypeScript interfaces and types
│       └── index.ts           # Barrel exports for the feature slice
├── components/
│   ├── ui/                    # shadcn/ui base primitives
│   ├── layout/                # Shell layouts (Sidebar, TopNavbar, DashboardLayout, navigation.ts)
│   ├── providers/             # AuthProvider, AbilityProvider, QueryProvider, TenantThemeProvider
│   └── common/                # Shared app-level components (PermissionGate, RouteGuard)
├── configs/
│   ├── constants.ts           # Role constants, date formats, role-helper functions
│   └── querykey.ts            # Centralized QUERY_KEYS constant for all modules
├── hooks/                     # Shared hooks (use-custom-mutation, use-permissions, use-assigned-classes, etc.)
└── lib/                       # api-client, ability, jwt, session, utils
```

---

## File Placement & Single Source of Truth Rules

### 1. Zod Schemas (`schemas/`)
- Reside in `src/features/<feature>/schemas/`.
- Serve as the **single source of truth** for runtime form and payload validation.
- Export inferred TypeScript types directly from the schema file via `z.infer<typeof ...>`.

### 2. Pure Types (`types/`)
- Interfaces and types without runtime validation logic (API response shapes, filter parameter interfaces).

### 3. Thin App Router Pages (`src/app/`)
- Keep `page.tsx` files minimal; render the corresponding `*PageTemplate` or `*Module` exported from `src/features/<feature>/`.
