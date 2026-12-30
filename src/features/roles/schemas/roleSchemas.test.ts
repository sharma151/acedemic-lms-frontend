import { describe, expect, it } from "vitest";
import {
  AssignPermissionsSchema,
  RoleSchema,
  SYSTEM_PERMISSION_MODULES,
} from "./roleSchemas";

describe("roleSchemas", () => {
  it("rejects creating a role named Super Admin", () => {
    expect(RoleSchema.safeParse({ name: "Super Admin" }).success).toBe(false);
    expect(RoleSchema.safeParse({ name: "Librarian", description: "Library access" }).success).toBe(true);
  });

  it("validates AssignPermissionsSchema and system catalog", () => {
    expect(
      AssignPermissionsSchema.safeParse({
        permissions: [{ action: "read", subject: "Student" }],
      }).success,
    ).toBe(true);
    expect(SYSTEM_PERMISSION_MODULES.length).toBeGreaterThan(0);
  });
});
