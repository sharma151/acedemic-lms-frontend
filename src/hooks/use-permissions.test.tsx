import { describe, expect, it, beforeEach } from "vitest";
import { renderHook } from "@testing-library/react";
import React from "react";
import { AbilityProvider as CaslAbilityProvider } from "@casl/react";
import { createAppAbility } from "@/lib/ability";
import { useSession } from "@/lib/session";
import { usePermissions } from "./use-permissions";

describe("usePermissions", () => {
  beforeEach(() => {
    useSession.setState({
      user: {
        id: "u1",
        email: "teacher@demo.com",
        role: "Teacher",
        rules: [
          { action: "read", subject: "Student" },
          { action: "create", subject: "Attendance" },
        ],
      },
      isInitializing: false,
    });
  });

  it("evaluates can, canAny, and canAll against CASL ability", () => {
    const ability = createAppAbility([
      { action: "read", subject: "Student" },
      { action: "create", subject: "Attendance" },
    ]);

    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <CaslAbilityProvider value={ability}>{children}</CaslAbilityProvider>
    );

    const { result } = renderHook(() => usePermissions(), { wrapper });

    expect(result.current.can("read", "Student")).toBe(true);
    expect(result.current.can("read:Student")).toBe(true);
    expect(result.current.can("delete", "Student")).toBe(false);
    expect(result.current.canAny(["delete:Student", "create:Attendance"])).toBe(true);
    expect(result.current.canAll(["read:Student", "create:Attendance"])).toBe(true);
    expect(result.current.canAll(["read:Student", "delete:Student"])).toBe(false);
    expect(result.current.can("Teacher")).toBe(true);
  });
});
