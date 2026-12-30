import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithProviders } from "@/test/test-utils";
import { StudentSummaryCards } from "./StudentSummaryCards";

describe("StudentSummaryCards", () => {
  it("renders attendance stats and singular/plural leave request counts and days", () => {
    const { rerender } = renderWithProviders(
      <StudentSummaryCards
        attendanceSummary={{
          totalDays: 20,
          daysPresent: 17,
          daysAbsent: 2,
          lateCount: 1,
          excusedDays: 1,
          presentPercentage: 90,
          absentPercentage: 10,
        }}
        leaveSummary={{
          approvedLeaveDays: 0,
          pendingLeaveDays: 4,
          rejectedLeaveDays: 1,
          totalLeaveRequests: 2,
          approvedLeaveCount: 0,
          pendingLeaveCount: 1,
          rejectedLeaveCount: 1,
        }}
      />,
    );

    expect(screen.getByText("90%")).toBeInTheDocument();
    expect(screen.getByText("2 total requests submitted")).toBeInTheDocument();
    expect(screen.getByText("4 days")).toBeInTheDocument();
    expect(screen.getByText("1 day")).toBeInTheDocument();

    rerender(
      <StudentSummaryCards
        attendanceSummary={{
          totalDays: 10,
          daysPresent: 9,
          daysAbsent: 1,
          lateCount: 0,
          excusedDays: 0,
          presentPercentage: 90,
          absentPercentage: 10,
        }}
        leaveSummary={{
          approvedLeaveDays: 1,
          pendingLeaveDays: 0,
          rejectedLeaveDays: 0,
          totalLeaveRequests: 1,
          approvedLeaveCount: 1,
          pendingLeaveCount: 0,
          rejectedLeaveCount: 0,
        }}
      />,
    );
    expect(screen.getByText("1 total request submitted")).toBeInTheDocument();
  });
});
