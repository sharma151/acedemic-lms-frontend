"use client";

import React from "react";
import {
  BookOpen,
  Clock,
  CalendarClock,
  CheckCircle2,
  AlertCircle,
  ClipboardCheck,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useTeacherTodayClasses } from "../../api/teacher-dashboard";
import type { TeacherClassSlotItem, ClassLiveStatus } from "../../types";

export interface RegisterTarget {
  date: string;
  className: string;
  section?: string;
  periodName?: string;
}

interface TeacherTodayClassesCardProps {
  timetableEnabled: boolean;
  currentDate: string;
  initialToday: {
    totalClassesToday: number;
    currentClass: TeacherClassSlotItem | null;
    nextClass: TeacherClassSlotItem | null;
    classes: TeacherClassSlotItem[];
  };
  onMarkAttendance: (target: RegisterTarget) => void;
}

function getLiveStatusBadge(status: ClassLiveStatus) {
  switch (status) {
    case "ONGOING":
      return (
        <Badge className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/30 text-[10px]">
          ONGOING
        </Badge>
      );
    case "UPCOMING":
      return (
        <Badge className="bg-blue-500/15 text-blue-700 dark:text-blue-400 border-blue-500/30 text-[10px]">
          UPCOMING
        </Badge>
      );
    default:
      return (
        <Badge variant="secondary" className="text-[10px]">
          COMPLETED
        </Badge>
      );
  }
}

export function TeacherTodayClassesCard({
  timetableEnabled,
  currentDate,
  initialToday,
  onMarkAttendance,
}: TeacherTodayClassesCardProps) {
  const { data: todayData } = useTeacherTodayClasses({
    enabled: timetableEnabled,
  });

  const currentClass = todayData?.currentClass ?? initialToday.currentClass;
  const nextClass = todayData?.nextClass ?? initialToday.nextClass;
  const classes =
    todayData?.classes && todayData.classes.length > 0
      ? todayData.classes
      : initialToday.classes;
  const totalToday =
    todayData?.totalClassesToday ?? initialToday.totalClassesToday;

  const displayList = React.useMemo(() => {
    if (classes.length > 0) return classes;
    const merged: TeacherClassSlotItem[] = [];
    if (currentClass) merged.push(currentClass);
    if (
      nextClass &&
      !merged.some((c) => c.timetableId === nextClass.timetableId)
    ) {
      merged.push(nextClass);
    }
    return merged;
  }, [classes, currentClass, nextClass]);

  return (
    <Card className="border-border/80 shadow-2xs flex flex-col h-full">
      <CardHeader className="pb-3 flex flex-row items-start justify-between gap-3 space-y-0">
        <div>
          <CardTitle className="text-base flex items-center gap-2">
            <CalendarClock className="h-4 w-4 text-primary" />
            Today&apos;s Assigned Classes
          </CardTitle>
          <CardDescription>
            {totalToday} scheduled {totalToday === 1 ? "session" : "sessions"}{" "}
            today
          </CardDescription>
        </div>
        {currentClass && (
          <Badge className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/30 text-[11px]">
            Live Now: {currentClass.slot}
          </Badge>
        )}
      </CardHeader>

      <CardContent className="space-y-3 flex-1 flex flex-col">
        {!timetableEnabled ? (
          <div className="flex-1 flex items-center justify-center rounded-lg border border-dashed border-border p-6 text-center text-xs text-muted-foreground">
            Timetable feature is not enabled on your institution&apos;s plan.
          </div>
        ) : displayList.length === 0 ? (
          <div className="flex-1 flex items-center justify-center rounded-lg border border-dashed border-border p-6 text-center text-xs text-muted-foreground">
            No classes scheduled for today.
          </div>
        ) : (
          <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
            {displayList.map((item) => (
              <div
                key={item.timetableId}
                className="rounded-lg border border-border/70 bg-muted/20 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <BookOpen className="h-3.5 w-3.5 text-primary shrink-0" />
                    <span className="text-sm font-semibold text-foreground">
                      {item.subject.name}
                    </span>
                    <Badge variant="outline" className="text-[10px] h-4 px-1.5">
                      Class {item.class.name}
                      {item.class.section ? ` - ${item.class.section}` : ""}
                    </Badge>
                    {getLiveStatusBadge(item.realTimeStatus)}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {item.slot} ({item.startTime}–{item.endTime})
                    </span>
                    {item.attendanceMarked ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
                        <CheckCircle2 className="h-3 w-3" />
                        Attendance Marked
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400 font-medium">
                        <AlertCircle className="h-3 w-3" />
                        {item.attendanceActionRequired
                          ? "Action Required"
                          : "Pending"}
                      </span>
                    )}
                  </div>
                </div>

                <Button
                  size="sm"
                  variant={item.attendanceMarked ? "outline" : "default"}
                  className="h-8 text-xs shrink-0"
                  onClick={() =>
                    onMarkAttendance({
                      date: item.date || currentDate,
                      className: item.class.name,
                      section: item.class.section || undefined,
                      periodName: item.slot,
                    })
                  }
                >
                  <ClipboardCheck className="h-3.5 w-3.5 mr-1.5" />
                  {item.attendanceMarked ? "View / Edit" : "Mark Attendance"}
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
