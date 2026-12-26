import { describe, expect, it, vi, beforeEach } from "vitest";
import { apiClient } from "@/lib/api-client";
import { attendanceService } from "./attendance.service";

vi.mock("@/lib/api-client", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/api-client")>();
  return {
    ...actual,
    apiClient: {
      get: vi.fn(),
      post: vi.fn(),
    },
  };
});

const VALID_UUID = "440e8400-e29b-41d4-a716-446655440001";

describe("attendanceService", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("loads filter options and falls back to /attendance/filter-options on error", async () => {
    vi.mocked(apiClient.get)
      .mockRejectedValueOnce(new Error("404"))
      .mockResolvedValueOnce({
        data: {
          data: {
            classes: [{ id: VALID_UUID, name: "10", sections: [{ id: "sec-1", name: "A" }] }],
            periods: [{ id: "p-1", name: "Period 1", startTime: "08:30", endTime: "09:30" }],
          },
        },
      });

    const result = await attendanceService.getFilterOptions();
    expect(result.classes).toEqual([{ id: VALID_UUID, name: "Grade 10" }]);
    expect(result.sections).toEqual([{ id: "sec-1", classId: VALID_UUID, name: "A" }]);
    expect(result.periods).toHaveLength(1);
  });

  it("returns empty register when classId is not a valid UUID", async () => {
    const res = await attendanceService.getRegister({
      classId: "invalid",
      date: "2026-12-20",
    });
    expect(res.students).toEqual([]);
    expect(apiClient.get).not.toHaveBeenCalled();
  });

  it("fetches register, summary, subjectWise, calendar, overviewStats, dailyMatrix, and chronicAbsenteeism", async () => {
    vi.mocked(apiClient.get)
      .mockResolvedValueOnce({
        data: {
          data: {
            class: { id: VALID_UUID, name: "10" },
            section: { id: "sec-1", name: "A" },
            isSubmitted: true,
            students: [{ studentId: "s1", name: "Alex Turner", status: "PRESENT" }],
          },
        },
      })
      .mockResolvedValueOnce({
        data: { data: { attendanceRate: 92, totalDays: 20, presentDays: 18, absentDays: 2 } },
      })
      .mockResolvedValueOnce({
        data: { data: [{ subjectId: "sub1", subjectName: "Math", percentage: 95 }] },
      })
      .mockResolvedValueOnce({
        data: { data: { events: [{ date: "2026-12-01", status: "PRESENT" }] } },
      })
      .mockResolvedValueOnce({
        data: { data: { submittedClassesCount: 3, totalClassesCount: 5, schoolAttendanceRate: 88 } },
      })
      .mockResolvedValueOnce({
        data: { data: [{ classId: VALID_UUID, className: "10", status: "SUBMITTED", totalStudents: 25 }] },
      })
      .mockResolvedValueOnce({
        data: { data: [{ studentId: "s1", studentName: "Alex", class: "10 - A", attendancePercentage: 60 }] },
      });

    const reg = await attendanceService.getRegister({ classId: VALID_UUID, date: "2026-12-20" });
    expect(reg.isLocked).toBe(true);
    expect(reg.students).toHaveLength(1);

    const summary = await attendanceService.getSummary({ studentId: VALID_UUID });
    expect(summary.attendanceRate).toBe(92);

    const subj = await attendanceService.getSubjectWise({ studentId: VALID_UUID });
    expect(subj[0].subjectName).toBe("Math");

    const cal = await attendanceService.getCalendar({ studentId: VALID_UUID, month: 12, year: 2026 });
    expect(cal).toHaveLength(1);

    const stats = await attendanceService.getOverviewStats("2026-12-20");
    expect(stats.submittedClassesCount).toBe(3);

    const matrix = await attendanceService.getDailyMatrix("2026-12-20");
    expect(matrix[0].status).toBe("Submitted");

    const chronic = await attendanceService.getChronicAbsenteeism({ thresholdRate: 75 });
    expect(chronic[0].className).toBe("10");
  });

  it("submits attendance, creates/reviews leave requests, and reminds teacher", async () => {
    vi.mocked(apiClient.post)
      .mockResolvedValueOnce({ data: { data: { message: "Saved" } } })
      .mockResolvedValueOnce({ data: { data: { id: "lr-1", status: "PENDING" } } })
      .mockResolvedValueOnce({ data: { data: { id: "lr-1", status: "APPROVED" } } })
      .mockResolvedValueOnce({ data: { data: { message: "Reminded" } } });

    const submit = await attendanceService.submitAttendance({
      date: "2026-12-20",
      class_id: VALID_UUID,
      section_id: "sec-1",
      records: [{ student_id: VALID_UUID, status: "PRESENT" }],
    });
    expect(submit.message).toBe("Saved");

    const created = await attendanceService.createLeaveRequest({
      student_id: VALID_UUID,
      from_date: "2026-12-22",
      to_date: "2026-12-23",
      leave_type: "Sick",
      reason: "Fever",
    });
    expect(created.id).toBe("lr-1");

    const reviewed = await attendanceService.reviewLeaveRequest({
      id: "lr-1",
      status: "APPROVED",
      reviewNote: "OK",
    });
    expect(reviewed.status).toBe("APPROVED");

    const reminded = await attendanceService.remindTeacher({
      teacherId: VALID_UUID,
      class: "10",
      section: "A",
      date: "2026-12-20",
    });
    expect(reminded.message).toBe("Reminded");
  });
});
