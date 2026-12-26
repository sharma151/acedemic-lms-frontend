"use client";

import React, { useState, useMemo } from "react";
import { Badge } from "@/components/ui/badge";
import { AttendanceCalendar } from "@/features/attendance/components/AttendanceCalendar";
import { useStudentAttendanceCalendar } from "../../api/dashboard";
import type {
  StudentCalendarEvent,
  StudentCalendarMonthSummary,
} from "../../types";

interface StudentAttendanceCalendarCardProps {
  initialMonth: number;
  initialYear: number;
  initialEvents: StudentCalendarEvent[];
  initialMonthSummary: StudentCalendarMonthSummary;
}

export function StudentAttendanceCalendarCard({
  initialMonth,
  initialYear,
  initialEvents,
  initialMonthSummary,
}: StudentAttendanceCalendarCardProps) {
  const [selectedMonth, setSelectedMonth] = useState(initialMonth);
  const [selectedYear, setSelectedYear] = useState(initialYear);

  const isInitialMonth =
    selectedMonth === initialMonth && selectedYear === initialYear;

  const { data: calendarData } = useStudentAttendanceCalendar(
    { year: selectedYear, month: selectedMonth },
    { enabled: !isInitialMonth },
  );

  const events = useMemo(() => {
    const source = calendarData?.events || (isInitialMonth ? initialEvents : []);
    return source.map((e) => ({
      date: e.date,
      status: e.status,
    }));
  }, [calendarData?.events, isInitialMonth, initialEvents]);

  const summary =
    calendarData?.monthSummary ||
    (isInitialMonth ? initialMonthSummary : undefined);

  return (
    <div className="space-y-3">
      <AttendanceCalendar
        daysData={events}
        currentDate={new Date(initialYear, initialMonth - 1, 1)}
        onMonthChange={(m, y) => {
          setSelectedMonth(m);
          setSelectedYear(y);
        }}
      />

      {summary && (
        <div className="flex flex-wrap items-center gap-2 px-1">
          <Badge variant="outline" className="text-[11px]">
            Month Present: {summary.presentPercentage}% ({summary.presentDays}/{summary.totalDays})
          </Badge>
          <Badge variant="outline" className="text-[11px]">
            Absent: {summary.absentDays}
          </Badge>
          <Badge variant="outline" className="text-[11px]">
            Late: {summary.lateDays}
          </Badge>
          <Badge variant="outline" className="text-[11px]">
            Excused: {summary.excusedDays}
          </Badge>
        </div>
      )}
    </div>
  );
}
