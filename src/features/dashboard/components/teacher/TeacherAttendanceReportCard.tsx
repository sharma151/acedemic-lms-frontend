"use client";

import React, { useState, useMemo } from "react";
import { BarChart3, Loader2 } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { AttendanceRingChart } from "@/features/attendance/components/AttendanceRingChart";
import { useTeacherAttendanceReport } from "../../api/teacher-dashboard";
import type { TeacherAttendanceReportStudentRow } from "../../types";

interface TeacherAttendanceReportCardProps {
  classNameFilter?: string;
  sectionFilter?: string;
}

export function TeacherAttendanceReportCard({
  classNameFilter,
  sectionFilter,
}: TeacherAttendanceReportCardProps) {
  const [period, setPeriod] = useState<"week" | "month">("month");

  const { data: report, isLoading } = useTeacherAttendanceReport({
    period,
    className: classNameFilter,
    section: sectionFilter,
  });

  const flattenedStudents = useMemo(() => {
    if (!report?.classes) return [];
    const rows: Array<
      TeacherAttendanceReportStudentRow & { classLabel: string }
    > = [];
    for (const clsGroup of report.classes) {
      const label =
        clsGroup.class.label ||
        `${clsGroup.class.name}${clsGroup.class.section ? ` - ${clsGroup.class.section}` : ""}`;
      for (const st of clsGroup.students || []) {
        rows.push({ ...st, classLabel: label });
      }
    }
    return rows;
  }, [report]);

  const columns: ColumnDef<
    TeacherAttendanceReportStudentRow & { classLabel: string }
  >[] = [
    {
      header: "Roll",
      cell: (row) => (
        <span className="font-mono text-xs text-muted-foreground">
          {row.rollNumber ?? "—"}
        </span>
      ),
    },
    {
      header: "Student",
      cell: (row) => (
        <div className="flex flex-col">
          <span className="text-sm font-medium text-foreground">{row.name}</span>
          <span className="text-[11px] font-mono text-muted-foreground">
            {row.admissionNumber}
          </span>
        </div>
      ),
    },
    {
      header: "Class",
      accessorKey: "classLabel",
    },
    {
      header: "Present / Marked",
      cell: (row) => (
        <span className="text-xs font-mono text-foreground">
          {row.presentCount} / {row.totalMarked}
        </span>
      ),
    },
    {
      header: "Absent",
      cell: (row) => (
        <span className="text-xs font-mono text-rose-600 dark:text-rose-400">
          {row.absentCount}
        </span>
      ),
    },
    {
      header: "Rate",
      cell: (row) => (
        <Badge
          variant="outline"
          className={
            row.presentPercentage >= 75
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-[11px]"
              : "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-400 text-[11px]"
          }
        >
          {row.presentPercentage}%
        </Badge>
      ),
    },
  ];

  return (
    <Card className="border-border/80 shadow-2xs">
      <CardHeader className="pb-4 flex flex-row items-start justify-between gap-3 space-y-0">
        <div>
          <CardTitle className="text-base flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-primary" />
            Class &amp; Student Attendance Report
          </CardTitle>
          <CardDescription>
            {report
              ? `${report.label} (${report.startDate} to ${report.endDate})`
              : "Attendance summary across assigned classes"}
          </CardDescription>
        </div>

        <Select
          value={period}
          onValueChange={(v) => setPeriod(v as "week" | "month")}
        >
          <SelectTrigger className="w-32 h-8 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>

      <CardContent className="space-y-5">
        {isLoading ? (
          <div className="py-10 flex justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        ) : !report ? (
          <div className="rounded-lg border border-dashed border-border p-6 text-center text-xs text-muted-foreground">
            No attendance report data available.
          </div>
        ) : (
          <>
            <div className="flex flex-col sm:flex-row items-center gap-6 rounded-lg border border-border/70 bg-muted/20 p-4">
              <div className="shrink-0">
                <AttendanceRingChart
                  percentage={Math.round(report.summary.presentPercentage || 0)}
                  size={110}
                  strokeWidth={9}
                />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
                <div className="rounded-md bg-card border border-border/60 p-2.5">
                  <p className="text-[11px] text-muted-foreground">Students</p>
                  <p className="text-lg font-bold text-foreground">
                    {report.summary.totalStudents}
                  </p>
                </div>
                <div className="rounded-md bg-card border border-border/60 p-2.5">
                  <p className="text-[11px] text-muted-foreground">Present</p>
                  <p className="text-lg font-bold text-emerald-700 dark:text-emerald-400">
                    {report.summary.presentCount}
                  </p>
                </div>
                <div className="rounded-md bg-card border border-border/60 p-2.5">
                  <p className="text-[11px] text-muted-foreground">Absent</p>
                  <p className="text-lg font-bold text-rose-700 dark:text-rose-400">
                    {report.summary.absentCount}
                  </p>
                </div>
                <div className="rounded-md bg-card border border-border/60 p-2.5">
                  <p className="text-[11px] text-muted-foreground">Late / Excused</p>
                  <p className="text-lg font-bold text-foreground">
                    {report.summary.lateCount} / {report.summary.excusedCount}
                  </p>
                </div>
              </div>
            </div>

            <DataTable
              data={flattenedStudents}
              columns={columns}
              isLoading={false}
              emptyMessage="No student attendance records for this period."
            />
          </>
        )}
      </CardContent>
    </Card>
  );
}
