import { describe, expect, it } from "vitest";
import { attendanceFilterSchema, leaveRequestSchema } from "./attendance.schema";

describe("attendance schemas", () => {
  it("validates leaveRequestSchema date ordering", () => {
    expect(
      leaveRequestSchema.safeParse({
        student_id: "s1",
        from_date: "2026-12-22",
        to_date: "2026-12-23",
        leave_type: "Sick",
        reason: "Medical checkup",
      }).success,
    ).toBe(true);

    expect(
      leaveRequestSchema.safeParse({
        student_id: "s1",
        from_date: "2026-12-23",
        to_date: "2026-12-22",
        leave_type: "Sick",
        reason: "Medical checkup",
      }).success,
    ).toBe(false);
  });

  it("validates attendanceFilterSchema", () => {
    expect(
      attendanceFilterSchema.safeParse({
        class_id: "c1",
        section_id: "s1",
        date: "2026-12-20",
      }).success,
    ).toBe(true);
  });
});
