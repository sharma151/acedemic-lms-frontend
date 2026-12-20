# Design System, Colors & Styling Tokens

## Strict Rule: Zero Raw Color Literals

Never use hardcoded hex codes, RGB, or HSL strings in component files, inline styles, or arbitrary Tailwind classes:
- ❌ Prohibited: `className="bg-[#1E2E5C] text-[#333333] border-[#E2E8F0]"`
- ❌ Prohibited: `style={{ color: "#1e293b", backgroundColor: "rgb(240, 243, 246)" }}`
- ✅ Required: `className="bg-card text-foreground border-border"`

---

## Token Architecture in `acedemic-lms-frontend`

The application uses Tailwind CSS v4 alongside CSS custom properties defined in `src/app/globals.css`.

### 1. Typography & Text Tokens
- `text-foreground` — Primary high-contrast text
- `text-muted-foreground` — Muted secondary/placeholder text
- `text-primary` — Brand accent text
- `text-destructive` — Error or destructive text

### 2. Border Tokens
- `border-border` — Standard element dividers & card borders
- `border-input` — Input and form control borders

### 3. Background & Surface Tokens
- `bg-background` — Page background
- `bg-card` — Card and container backgrounds
- `bg-primary` / `text-primary-foreground` — Primary action buttons
- `bg-muted` / `text-muted-foreground` — Muted fills, tabs, badges
- `bg-accent` / `text-accent-foreground` — Hover and selection states
- `bg-destructive` / `text-destructive-foreground` — Danger action buttons

---

## Dark Mode Compatibility

When using Tailwind color utilities for status badges, always pair light colors with `dark:` variants (e.g., `bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300`).
