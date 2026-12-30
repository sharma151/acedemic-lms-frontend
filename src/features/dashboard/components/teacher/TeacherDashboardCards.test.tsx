import { describe, expect, it, vi } from "vitest";
import { screen, fireEvent } from "@testing-library/react";
import { renderWithProviders } from "@/test/test-utils";
import { TeacherTodayClassesCard } from "./TeacherTodayClassesCard";
import { TeacherWarningsCard } from "./TeacherWarningsCard";
import { TeacherLeaveRequestsCard } from "./TeacherLeaveRequestsCard";

vi.mock("../../api/teacher-dashboard", () => ({
  useTeacherTodayClasses: vi.fn(() => ({ data: undefined, isLoading: false })),
  useTeacherLeaveRequests: vi.fn(() => ({ data: [], isLoading: false })),
  useReviewTeacherLeave: vi.fn(() => ({
    mutate: vi.fn(),
    isPending: false,
  })),
}));

describe("Teacher Dashboard Cards", () => {
  it("renders TeacherTodayClassesCard states (disabled, empty, ongoing/upcoming/completed)", () => {
    const onMarkAttendance = vi.fn();
    const { rerender } = renderWithProviders(
      <TeacherTodayClassesCard
        timetableEnabled={false}
        currentDate="2026-12-20"
        initialToday={{
          totalClassesToday: 0,
          currentClass: null,
          nextClass: null,
          classes: [],
        }}
        onMarkAttendance={onMarkAttendance}
      />,
    );
    expect(
      screen.getByText(/Timetable feature is not enabled/i),
    ).toBeInTheDocument();

    rerender(
      <TeacherTodayClassesCard
        timetableEnabled={true}
        currentDate="2026-12-20"
        initialToday={{
          totalClassesToday: 0,
          currentClass: null,
          nextClass: null,
          classes: [],
        }}
        onMarkAttendance={onMarkAttendance}
      />,
    );
    expect(
      screen.getByText("No classes scheduled for today."),
    ).toBeInTheDocument();

    rerender(
      <TeacherTodayClassesCard
        timetableEnabled={true}
        currentDate="2026-12-20"
        initialToday={{
          totalClassesToday: 3,
          currentClass: {
            timetableId: "tt-1",
            date: "2026-12-20",
            day: "Sunday",
            slot: "Period 1",
            startTime: "08:30",
            endTime: "09:30",
            realTimeStatus: "ONGOING",
            attendanceMarked: false,
            attendanceActionRequired: true,
            class: { id: "c1", name: "10", section: "A" },
            subject: { id: "sub1", name: "Mathematics", code: "MATH-10" },
          },
          nextClass: {
            timetableId: "tt-2",
            date: "2026-12-20",
            day: "Sunday",
            slot: "Period 2",
            startTime: "09:30",
            endTime: "10:30",
            realTimeStatus: "UPCOMING",
            attendanceMarked: false,
            attendanceActionRequired: false,
            class: { id: "c1", name: "10", section: "A" },
            subject: { id: "sub2", name: "Physics", code: "PHY-10" },
          },
          classes: [
            {
              timetableId: "tt-1",
              date: "2026-12-20",
              day: "Sunday",
              slot: "Period 1",
              startTime: "08:30",
              endTime: "09:30",
              realTimeStatus: "ONGOING",
              attendanceMarked: false,
              attendanceActionRequired: true,
              class: { id: "c1", name: "10", section: "A" },
              subject: { id: "sub1", name: "Mathematics", code: "MATH-10" },
            },
            {
              timetableId: "tt-2",
              date: "2026-12-20",
              day: "Sunday",
              slot: "Period 2",
              startTime: "09:30",
              endTime: "10:30",
              realTimeStatus: "UPCOMING",
              attendanceMarked: false,
              attendanceActionRequired: false,
              class: { id: "c1", name: "10", section: "A" },
              subject: { id: "sub2", name: "Physics", code: "PHY-10" },
            },
            {
              timetableId: "tt-3",
              date: "2026-12-20",
              day: "Sunday",
              slot: "Period 3",
              startTime: "10:30",
              endTime: "11:30",
              realTimeStatus: "COMPLETED",
              attendanceMarked: true,
              attendanceActionRequired: false,
              class: { id: "c1", name: "10", section: "A" },
              subject: { id: "sub3", name: "Chemistry", code: "CHEM-10" },
            },
          ],
        }}
        onMarkAttendance={onMarkAttendance}
      />,
    );
    expect(screen.getByText("Mathematics")).toBeInTheDocument();
    expect(screen.getByText("Physics")).toBeInTheDocument();
    expect(screen.getByText("Chemistry")).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole("button", { name: /Mark Attendance/i })[0]);
    expect(onMarkAttendance).toHaveBeenCalledTimes(1);
  });

  it("renders TeacherWarningsCard empty and populated states", () => {
    const onMarkMissed = vi.fn();
    const { rerender } = renderWithProviders(
      <TeacherWarningsCard
        lookbackStartDate="2026-11-27"
        lookbackEndDate="2026-12-26"
        count={0}
        warnings={[]}
        onMarkMissed={onMarkMissed}
      />,
    );
    expect(
      screen.getByText(/All scheduled attendance sessions are up to date/i),
    ).toBeInTheDocument();

    rerender(
      <TeacherWarningsCard
        lookbackStartDate="2026-11-27"
        lookbackEndDate="2026-12-26"
        count={1}
        warnings={[
          {
            timetableId: "tt-1",
            date: "2026-12-19",
            day: "Saturday",
            isToday: false,
            class: { id: "c1", name: "10", section: "A" },
            subject: { id: "sub1", name: "Mathematics", code: "MATH-10" },
            period: { id: "p1", name: "Period 1", startTime: "08:00", endTime: "09:00" },
            enrolledStudentsCount: 25,
            warningMessage: "Attendance not marked for 10 - A",
          },
        ]}
        onMarkMissed={onMarkMissed}
      />,
    );

    expect(screen.getByText("Attendance not marked for 10 - A")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Mark Now/i }));
    expect(onMarkMissed).toHaveBeenCalledTimes(1);
  });

  it("renders TeacherLeaveRequestsCard empty state", () => {
    renderWithProviders(<TeacherLeaveRequestsCard />);
    expect(screen.getByText("Student Leave Requests")).toBeInTheDocument();
  });
});
