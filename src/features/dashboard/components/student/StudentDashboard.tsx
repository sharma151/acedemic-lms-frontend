"use client";

import React from "react";
import { Loader2, AlertCircle } from "lucide-react";
import { useStudentDashboard } from "../../api/dashboard";
import { StudentDashboardHeader } from "./StudentDashboardHeader";
import { StudentSummaryCards } from "./StudentSummaryCards";
import { StudentAttendanceCalendarCard } from "./StudentAttendanceCalendarCard";
import { StudentUpcomingClassesCard } from "./StudentUpcomingClassesCard";
import { StudentAttendanceRecordsCard } from "./StudentAttendanceRecordsCard";

export function StudentDashboard() {
  const { data: overview, isLoading, isError } = useStudentDashboard();

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-3 text-muted-foreground">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-xs font-medium">Loading your student dashboard...</p>
      </div>
    );
  }

  if (isError || !overview) {
    return (
      <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-8 text-center">
        <AlertCircle className="h-8 w-8 text-destructive mx-auto mb-2" />
        <h3 className="text-sm font-semibold text-foreground">
          Unable to load student dashboard
        </h3>
        <p className="text-xs text-muted-foreground mt-1">
          Please refresh the page or verify your institution&apos;s attendance feature is active.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <StudentDashboardHeader
        student={overview.student}
        dateContext={overview.dateContext}
      />

      <StudentSummaryCards
        attendanceSummary={overview.attendanceSummary}
        leaveSummary={overview.leaveSummary}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
        <StudentAttendanceCalendarCard
          initialMonth={overview.attendanceCalendar.month}
          initialYear={overview.attendanceCalendar.year}
          initialEvents={overview.attendanceCalendar.events}
          initialMonthSummary={overview.attendanceCalendar.monthSummary}
        />

        <StudentUpcomingClassesCard
          timetableEnabled={overview.timetableEnabled}
          initialTodayClasses={overview.todayClasses}
          initialUpcomingClasses={overview.upcomingClasses}
        />
      </div>

      <StudentAttendanceRecordsCard />
    </div>
  );
}
