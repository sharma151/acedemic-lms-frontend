import { describe, expect, it } from "vitest";
import {
  academicYearSchema,
  assignClassTeacherSchema,
  classSectionSchema,
  subjectSchema,
} from "./academics";

describe("academics schemas", () => {
  it("validates academicYearSchema date ordering", () => {
    const valid = academicYearSchema.safeParse({
      name: "2026-2027",
      startDate: "2026-04-01",
      endDate: "2027-03-31",
      isCurrent: true,
      status: "ACTIVE",
    });
    expect(valid.success).toBe(true);

    const invalidDates = academicYearSchema.safeParse({
      name: "2026",
      startDate: "2026-04-01",
      endDate: "2026-03-01",
      isCurrent: false,
      status: "UPCOMING",
    });
    expect(invalidDates.success).toBe(false);
  });

  it("validates classSectionSchema, subjectSchema, and assignClassTeacherSchema", () => {
    expect(
      classSectionSchema.safeParse({
        academicYearId: "ay-1",
        name: "10",
        section: "A",
      }).success,
    ).toBe(true);

    expect(
      subjectSchema.safeParse({
        classId: "c1",
        name: "Mathematics",
        code: "MATH-10",
        teacherId: null,
      }).success,
    ).toBe(true);

    expect(
      assignClassTeacherSchema.safeParse({ classTeacherId: null }).success,
    ).toBe(true);
  });
});
