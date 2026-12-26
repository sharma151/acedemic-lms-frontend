"use client";

import React, { useState, useMemo } from "react";
import { Loader2, AlertCircle } from "lucide-react";
import { useAssignedClasses } from "@/hooks/use-assigned-classes";
import { useTeacherDashboard } from "../../api/teacher-dashboard";
import { TeacherDashboardHeader } from "./TeacherDashboardHeader";
import {
  TeacherTodayClassesCard,
  type RegisterTarget,
} from "./TeacherTodayClassesCard";
import { TeacherWarningsCard } from "./TeacherWarningsCard";
import { TeacherLeaveRequestsCard } from "./TeacherLeaveRequestsCard";
import { TeacherStudentsOnLeaveCard } from "./TeacherStudentsOnLeaveCard";
import { TeacherAttendanceReportCard } from "./TeacherAttendanceReportCard";
import { TeacherRegisterDialog } from "./TeacherRegisterDialog";

export function TeacherDashboard() {
  const assignedClasses = useAssignedClasses();
  const [selectedClassKey, setSelectedClassKey] = useState<string>("ALL");
  const [registerTarget, setRegisterTarget] = useState<RegisterTarget | null>(
    null,
  );

  const activeClassFilter = useMemo(() => {
    if (selectedClassKey === "ALL") return undefined;
    return assignedClasses.find((c) => c.id === selectedClassKey);
  }, [selectedClassKey, assignedClasses]);

  const classNameFilter = activeClassFilter?.name;
  const sectionFilter = activeClassFilter?.section || undefined;

  const { data: overview, isLoading, isError } = useTeacherDashboard({
    className: classNameFilter,
    section: sectionFilter,
  });

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-3 text-muted-foreground">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-xs font-medium">Loading your teacher dashboard...</p>
      </div>
    );
  }

  if (isError || !overview) {
    return (
      <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-8 text-center">
        <AlertCircle className="h-8 w-8 text-destructive mx-auto mb-2" />
        <h3 className="text-sm font-semibold text-foreground">
          Unable to load teacher dashboard
        </h3>
        <p className="text-xs text-muted-foreground mt-1">
          Please refresh the page or verify your institution&apos;s attendance feature is active.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <TeacherDashboardHeader
        teacher={overview.teacher}
        dateContext={overview.dateContext}
        academicYear={overview.academicYear}
        selectedClassKey={selectedClassKey}
        onClassFilterChange={setSelectedClassKey}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
        <TeacherTodayClassesCard
          timetableEnabled={overview.timetableEnabled}
          currentDate={overview.dateContext.currentDate}
          initialToday={overview.todayClasses}
          onMarkAttendance={setRegisterTarget}
        />

        <TeacherWarningsCard
          lookbackStartDate={overview.missedAttendanceWarnings.lookbackStartDate}
          lookbackEndDate={overview.missedAttendanceWarnings.lookbackEndDate}
          count={overview.missedAttendanceWarnings.count}
          warnings={overview.missedAttendanceWarnings.warnings}
          onMarkMissed={setRegisterTarget}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
        <TeacherLeaveRequestsCard
          classNameFilter={classNameFilter}
          sectionFilter={sectionFilter}
        />

        <TeacherStudentsOnLeaveCard
          classNameFilter={classNameFilter}
          sectionFilter={sectionFilter}
        />
      </div>

      <TeacherAttendanceReportCard
        classNameFilter={classNameFilter}
        sectionFilter={sectionFilter}
      />

      <TeacherRegisterDialog
        target={registerTarget}
        open={!!registerTarget}
        onOpenChange={(open) => {
          if (!open) setRegisterTarget(null);
        }}
      />
    </div>
  );
}
