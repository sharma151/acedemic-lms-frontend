"use client";

import React from "react";
import { CheckCircle2, XCircle, Clock, FileCheck2, CalendarCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AttendanceRingChart } from "@/features/attendance/components/AttendanceRingChart";
import type { StudentAttendanceSummary, StudentLeaveSummary } from "../../types";

interface StudentSummaryCardsProps {
  attendanceSummary: StudentAttendanceSummary;
  leaveSummary: StudentLeaveSummary;
}

export function StudentSummaryCards({
  attendanceSummary,
  leaveSummary,
}: StudentSummaryCardsProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      {/* Attendance Rate & Breakdown */}
      <Card className="lg:col-span-2 border-border/80 shadow-2xs">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <CalendarCheck className="h-4 w-4 text-primary" />
            Attendance Summary
          </CardTitle>
          <CardDescription>
            Overall attendance across {attendanceSummary.totalDays} recorded days
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row items-center gap-6">
          <div className="shrink-0">
            <AttendanceRingChart
              percentage={Math.round(attendanceSummary.presentPercentage || 0)}
              size={128}
              strokeWidth={10}
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
            <div className="rounded-lg border border-border/70 bg-muted/20 p-3">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                Present
              </div>
              <p className="text-xl font-bold text-foreground mt-1">
                {attendanceSummary.daysPresent}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {attendanceSummary.presentPercentage}% rate
              </p>
            </div>

            <div className="rounded-lg border border-border/70 bg-muted/20 p-3">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <XCircle className="h-3.5 w-3.5 text-rose-600 dark:text-rose-400" />
                Absent
              </div>
              <p className="text-xl font-bold text-foreground mt-1">
                {attendanceSummary.daysAbsent}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {attendanceSummary.absentPercentage}% rate
              </p>
            </div>

            <div className="rounded-lg border border-border/70 bg-muted/20 p-3">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                Late
              </div>
              <p className="text-xl font-bold text-foreground mt-1">
                {attendanceSummary.lateCount}
              </p>
              <p className="text-[11px] text-muted-foreground">sessions</p>
            </div>

            <div className="rounded-lg border border-border/70 bg-muted/20 p-3">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <FileCheck2 className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                Excused
              </div>
              <p className="text-xl font-bold text-foreground mt-1">
                {attendanceSummary.excusedDays}
              </p>
              <p className="text-[11px] text-muted-foreground">days</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Leave Summary Card */}
      <Card className="border-border/80 shadow-2xs">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Leave Requests</CardTitle>
          <CardDescription>
            {leaveSummary.totalLeaveRequests} total{" "}
            {leaveSummary.totalLeaveRequests === 1 ? "request" : "requests"} submitted
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2.5">
          {[
            {
              label: "Approved Leave",
              days: leaveSummary.approvedLeaveDays,
              count: leaveSummary.approvedLeaveCount,
              toneClass: "text-emerald-700 dark:text-emerald-400",
            },
            {
              label: "Pending Review",
              days: leaveSummary.pendingLeaveDays,
              count: leaveSummary.pendingLeaveCount,
              toneClass: "text-amber-700 dark:text-amber-400",
            },
            {
              label: "Rejected",
              days: leaveSummary.rejectedLeaveDays,
              count: leaveSummary.rejectedLeaveCount,
              toneClass: "text-rose-700 dark:text-rose-400",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between gap-2 rounded-lg border border-border/60 bg-muted/20 px-3 py-2"
            >
              <span className="text-xs font-medium text-muted-foreground">
                {item.label}
              </span>
              <div className="flex items-center gap-2">
                <span className="rounded-full border border-border/60 bg-background px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                  {item.count} {item.count === 1 ? "request" : "requests"}
                </span>
                <span
                  className={`min-w-14 text-right text-sm font-semibold ${item.toneClass}`}
                >
                  {item.days} {item.days === 1 ? "day" : "days"}
                </span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
