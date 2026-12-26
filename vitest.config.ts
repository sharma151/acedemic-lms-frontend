import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    css: false,
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html", "lcov"],
      include: [
        "src/lib/**/*.{ts,tsx}",
        "src/utils/**/*.{ts,tsx}",
        "src/configs/**/*.{ts,tsx}",
        "src/components/common/**/*.{ts,tsx}",
        "src/features/**/schemas/**/*.{ts,tsx}",
        "src/features/**/utils/**/*.{ts,tsx}",
        "src/features/notifications/**/*.{ts,tsx}",
        "src/features/dashboard/components/student/StudentSummaryCards.tsx",
        "src/features/dashboard/components/teacher/TeacherTodayClassesCard.tsx",
        "src/features/dashboard/components/teacher/TeacherWarningsCard.tsx",
      ],
      exclude: [
        "src/**/*.test.{ts,tsx}",
        "src/**/index.ts",
        "src/test/**",
        "src/**/*.d.ts",
        "src/**/types/**",
        "src/**/types.ts",
      ],
      thresholds: {
        lines: 80,
        branches: 80,
        functions: 80,
        statements: 80,
      },
    },
  },
});
