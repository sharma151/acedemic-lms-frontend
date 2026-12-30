import { describe, expect, it } from "vitest";
import { registerTenantUserSchema } from "./tenantUserSchema";

describe("tenantUserSchema", () => {
  it("validates registerTenantUserSchema", () => {
    expect(
      registerTenantUserSchema.safeParse({
        tenantSlug: "demo",
        email: "user@demo.com",
        password: "secret123",
        firstName: "Alex",
        lastName: "Turner",
      }).success,
    ).toBe(true);

    expect(
      registerTenantUserSchema.safeParse({
        tenantSlug: "",
        email: "bad",
        password: "123",
        firstName: "",
        lastName: "",
      }).success,
    ).toBe(false);
  });
});
