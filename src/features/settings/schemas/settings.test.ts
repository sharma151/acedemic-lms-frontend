import { describe, expect, it } from "vitest";
import { settingsSchema } from "./settings";

describe("settingsSchema", () => {
  it("validates institution settings payload", () => {
    expect(
      settingsSchema.safeParse({
        timezone: "UTC",
        currency: "USD",
        academicSession: "2026-2027",
        contactEmail: "admin@demo.com",
        contactPhone: "+1234567890",
        address: "123 Campus Way",
      }).success,
    ).toBe(true);

    expect(
      settingsSchema.safeParse({
        timezone: "",
        currency: "USD",
        academicSession: "2026",
        contactEmail: "invalid",
        contactPhone: "",
        address: "",
      }).success,
    ).toBe(false);
  });
});
