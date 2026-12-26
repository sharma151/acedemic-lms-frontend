import { describe, expect, it } from "vitest";
import { AddUserSchema, UpdateUserSchema } from "./userSchemas";

describe("userSchemas", () => {
  it("requires student fields when roleName is Parent", () => {
    const missingStudent = AddUserSchema.safeParse({
      email: "parent@demo.com",
      firstName: "Jane",
      lastName: "Doe",
      roleName: "Parent",
      password: "Password1!",
      student: { name: "", class: "", rollNo: "" },
    });
    expect(missingStudent.success).toBe(false);

    const validParent = AddUserSchema.safeParse({
      email: "parent@demo.com",
      firstName: "Jane",
      lastName: "Doe",
      roleName: "Parent",
      password: "Password1!",
      student: { name: "Alex", class: "10", sec: "A", rollNo: 1, relationship: "Mother" },
    });
    expect(validParent.success).toBe(true);
  });

  it("allows non-Parent roles without student fields and validates UpdateUserSchema", () => {
    expect(
      AddUserSchema.safeParse({
        email: "teacher@demo.com",
        firstName: "Sarah",
        lastName: "Jenkins",
        roleName: "Teacher",
        password: "Password1!",
      }).success,
    ).toBe(true);

    expect(
      UpdateUserSchema.safeParse({
        firstName: "Sarah",
        lastName: "Jenkins",
      }).success,
    ).toBe(true);
  });
});
