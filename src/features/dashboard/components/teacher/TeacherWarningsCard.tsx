"use client";

import React from "react";
import { AlertTriangle, ClipboardEdit, Users } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { TeacherMissedWarningItem } from "../../types";
import type { RegisterTarget } from "./TeacherTodayClassesCard";

interface TeacherWarningsCardProps {
  lookbackStartDate: string;
  lookbackEndDate: string;
  count: number;
  warnings: TeacherMissedWarningItem[];
  onMarkMissed: (target: RegisterTarget) => void;
}

export function TeacherWarningsCard({
  lookbackStartDate,
  lookbackEndDate,
  count,
  warnings,
  onMarkMissed,
}: TeacherWarningsCardProps) {
  return (
    <Card className="border-border/80 shadow-2xs flex flex-col h-full">
      <CardHeader className="pb-3 flex flex-row items-start justify-between gap-3 space-y-0">
        <div>
          <CardTitle className="text-base flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            Missed Attendance Warnings
          </CardTitle>
          <CardDescription>
            Unmarked sessions ({lookbackStartDate} to {lookbackEndDate})
          </CardDescription>
        </div>
        <Badge
          variant={count > 0 ? "destructive" : "secondary"}
          className="font-mono text-xs"
        >
          {count}
        </Badge>
      </CardHeader>

      <CardContent className="flex-1">
        {warnings.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border p-6 text-center text-xs text-muted-foreground">
            All scheduled attendance sessions are up to date.
          </div>
        ) : (
          <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
            {warnings.map((w) => (
              <div
                key={`${w.timetableId}-${w.date}`}
                className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <p className="text-xs font-semibold text-foreground">
                    {w.warningMessage}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground">
                    <span>
                      {w.day}, {w.date} · {w.period.name} ({w.period.startTime}–
                      {w.period.endTime})
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {w.enrolledStudentsCount} students
                    </span>
                  </div>
                </div>

                <Button
                  size="sm"
                  variant="outline"
                  className="h-8 text-xs shrink-0 border-amber-500/40 hover:bg-amber-500/10"
                  onClick={() =>
                    onMarkMissed({
                      date: w.date,
                      className: w.class.name,
                      section: w.class.section || undefined,
                      periodName: w.period.name,
                    })
                  }
                >
                  <ClipboardEdit className="h-3.5 w-3.5 mr-1.5" />
                  Mark Now
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
