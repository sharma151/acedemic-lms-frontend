"use client";

import React from "react";
import { GraduationCap, Hash, Calendar, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type {
  StudentDashboardStudentInfo,
  StudentDashboardDateContext,
} from "../../types";

interface StudentDashboardHeaderProps {
  student: StudentDashboardStudentInfo;
  dateContext?: StudentDashboardDateContext;
}

export function StudentDashboardHeader({
  student,
  dateContext,
}: StudentDashboardHeaderProps) {
  return (
    <Card className="border-border/80 bg-card shadow-2xs">
      <CardContent className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center flex-wrap gap-2">
              <h2 className="text-base sm:text-lg font-semibold text-foreground">
                {student.name}
              </h2>
              {student.status && (
                <Badge
                  variant="outline"
                  className="text-[11px] border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                >
                  {student.status}
                </Badge>
              )}
              {student.admissionNumber && (
                <Badge variant="secondary" className="font-mono text-[11px]">
                  {student.admissionNumber}
                </Badge>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
              {student.class && (
                <span>
                  Class{" "}
                  <span className="font-semibold text-foreground">
                    {student.class.name}
                    {student.class.section ? ` — ${student.class.section}` : ""}
                  </span>
                </span>
              )}
              {student.class?.rollNumber !== undefined &&
                student.class?.rollNumber !== null && (
                  <span className="inline-flex items-center gap-1">
                    <Hash className="h-3 w-3" />
                    Roll{" "}
                    <span className="font-semibold text-foreground">
                      {student.class.rollNumber}
                    </span>
                  </span>
                )}
              {student.academicYear?.name && (
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  Session{" "}
                  <span className="font-semibold text-foreground">
                    {student.academicYear.name}
                  </span>
                </span>
              )}
            </div>
          </div>
        </div>

        {dateContext && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/40 border border-border/60 rounded-lg px-3 py-2 self-start md:self-auto">
            <Clock className="h-3.5 w-3.5 text-primary shrink-0" />
            <span className="font-medium text-foreground">
              {dateContext.currentDay}, {dateContext.currentDate}
            </span>
            <span className="font-mono text-[11px]">
              ({dateContext.currentTime} {dateContext.timezone})
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
