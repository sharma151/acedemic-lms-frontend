import { describe, expect, it } from "vitest";
import {
  changePasswordSchema,
  loginSchema,
  registerSchema,
} from "./authSchemas";

describe("authSchemas", () => {
  it("validates loginSchema", () => {
    expect(
      loginSchema.safeParse({ email: "a@b.com", password: "secret" }).success,
    ).toBe(true);
    expect(
      loginSchema.safeParse({ email: "bad", password: "" }).success,
    ).toBe(false);
  });

  it("validates registerSchema password matching", () => {
    expect(
      registerSchema.safeParse({
        fullName: "Alex Turner",
        email: "alex@demo.com",
        password: "Password123",
        confirmPassword: "Password123",
      }).success,
    ).toBe(true);

    expect(
      registerSchema.safeParse({
        fullName: "Alex Turner",
        email: "alex@demo.com",
        password: "Password123",
        confirmPassword: "Mismatch",
      }).success,
    ).toBe(false);
  });

  it("validates changePasswordSchema", () => {
    expect(
      changePasswordSchema.safeParse({
        currentPassword: "old",
        newPassword: "newpassword1",
        confirmPassword: "newpassword1",
      }).success,
    ).toBe(true);
    expect(
      changePasswordSchema.safeParse({
        currentPassword: "old",
        newPassword: "newpassword1",
        confirmPassword: "other",
      }).success,
    ).toBe(false);
  });
});
