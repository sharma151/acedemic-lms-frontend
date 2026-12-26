import { describe, expect, it } from "vitest";
import {
  createStudentSchema,
  linkParentSchema,
  promoteStudentSchema,
  updateStudentSchema,
} from "./students";

describe("students schemas", () => {
  it("validates createStudentSchema and updateStudentSchema", () => {
    expect(
      createStudentSchema.safeParse({
        email: "alex@demo.com",
        firstName: "Alex",
        lastName: "Turner",
        admissionNumber: "ADM-01",
        dateOfBirth: "2010-05-01",
        gender: "MALE",
        address: "123 Street",
        emergencyContactPhone: "555-0100",
        currentEnrollment: {
          academicYearId: "ay-1",
          classId: "c1",
          rollNumber: 1,
        },
      }).success,
    ).toBe(true);

    expect(
      updateStudentSchema.safeParse({ firstName: "Alex", status: "ACTIVE" })
        .success,
    ).toBe(true);
  });

  it("validates promoteStudentSchema and linkParentSchema", () => {
    expect(
      promoteStudentSchema.safeParse({
        academicYearId: "ay-2",
        classId: "c2",
        rollNumber: 5,
      }).success,
    ).toBe(true);

    expect(
      linkParentSchema.safeParse({
        parentUserId: "p1",
        relationship: "MOTHER",
      }).success,
    ).toBe(true);
  });
});
