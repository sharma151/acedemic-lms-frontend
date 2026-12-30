import { describe, expect, it } from "vitest";
import { canAccessAbility, createAppAbility } from "./ability";

describe("ability", () => {
  it("grants access when rule matches action and subject", () => {
    const ability = createAppAbility([
      { action: "read", subject: "Student" },
    ]);

    expect(
      canAccessAbility(ability, { action: "read", subject: "Student" }),
    ).toBe(true);
    expect(
      canAccessAbility(ability, { action: "create", subject: "Student" }),
    ).toBe(false);
  });

  it("blocks conditional own-record rules when unconditionalOnly is true", () => {
    const ability = createAppAbility([
      {
        action: "read",
        subject: "Student",
        conditions: { userId: "student-1" },
      },
    ]);

    expect(
      canAccessAbility(ability, { action: "read", subject: "Student" }),
    ).toBe(true);
    expect(
      canAccessAbility(ability, {
        action: "read",
        subject: "Student",
        unconditionalOnly: true,
      }),
    ).toBe(false);
  });

  it("allows tenant-scoped manage all rules when unconditionalOnly is true", () => {
    const ability = createAppAbility([
      {
        action: "manage",
        subject: "all",
        conditions: { tenantId: "tenant-1" },
      },
    ]);

    expect(
      canAccessAbility(ability, {
        action: "read",
        subject: "Student",
        unconditionalOnly: true,
      }),
    ).toBe(true);
  });

  it("supports array of required abilities using logical OR", () => {
    const ability = createAppAbility([
      { action: "update", subject: "TimetableConfiguration" },
    ]);

    expect(
      canAccessAbility(ability, [
        { action: "create", subject: "TimetableConfiguration" },
        { action: "update", subject: "TimetableConfiguration" },
      ]),
    ).toBe(true);
  });
});
