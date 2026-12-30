import { describe, expect, it } from "vitest";
import {
  AssignSubstituteSchema,
  ConfigurationFormSchema,
  CreateSlotSchema,
  PeriodFormSchema,
  WorkingDayFormSchema,
} from "./timetable";

describe("timetable schemas", () => {
  it("validates ConfigurationFormSchema, WorkingDayFormSchema, and PeriodFormSchema", () => {
    expect(
      ConfigurationFormSchema.safeParse({
        name: "Regular 2026",
        academicYearId: "ay-1",
      }).success,
    ).toBe(true);

    expect(
      WorkingDayFormSchema.safeParse({
        day: "MONDAY",
        label: "Monday",
        displayOrder: 1,
      }).success,
    ).toBe(true);

    expect(
      PeriodFormSchema.safeParse({
        name: "Period 1",
        startTime: "08:30",
        endTime: "09:30",
        displayOrder: 1,
      }).success,
    ).toBe(true);

    expect(
      PeriodFormSchema.safeParse({
        name: "Period 1",
        startTime: "invalid",
        endTime: "09:30",
        displayOrder: 1,
      }).success,
    ).toBe(false);
  });

  it("validates CreateSlotSchema and AssignSubstituteSchema", () => {
    expect(
      CreateSlotSchema.safeParse({
        academicYearId: "ay-1",
        timetableConfigurationId: "tc-1",
        periodId: "p-1",
        classId: "c-1",
        subjectId: "s-1",
        startTime: "08:30",
        endTime: "09:30",
        day: "Monday",
        slot: "Period 1",
      }).success,
    ).toBe(true);

    expect(
      AssignSubstituteSchema.safeParse({ secondaryTeacherId: "t-2" }).success,
    ).toBe(true);
  });
});
