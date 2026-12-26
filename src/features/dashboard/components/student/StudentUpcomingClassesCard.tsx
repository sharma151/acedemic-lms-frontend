"use client";

import React, { useState } from "react";
import { BookOpen, Clock, CalendarClock, UserCheck } from "lucide-react";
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
import { useStudentUpcoming } from "../../api/dashboard";
import type { StudentScheduledClassItem, ClassLiveStatus } from "../../types";

interface StudentUpcomingClassesCardProps {
  timetableEnabled: boolean;
  initialTodayClasses: StudentScheduledClassItem[];
  initialUpcomingClasses: StudentScheduledClassItem[];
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

export function StudentUpcomingClassesCard({
  timetableEnabled,
  initialTodayClasses,
  initialUpcomingClasses,
}: StudentUpcomingClassesCardProps) {
  const [daysAhead, setDaysAhead] = useState<number>(7);

  const { data: upcomingData } = useStudentUpcoming(
    { days: daysAhead },
    { enabled: timetableEnabled && daysAhead !== 7 },
  );

  const todayClasses = upcomingData?.todayClasses ?? initialTodayClasses;
  const upcomingClasses =
    upcomingData?.upcomingClasses ?? initialUpcomingClasses;

  return (
    <Card className="border-border/80 shadow-2xs flex flex-col">
      <CardHeader className="pb-3 flex flex-row items-start justify-between gap-3 space-y-0">
        <div>
          <CardTitle className="text-base flex items-center gap-2">
            <CalendarClock className="h-4 w-4 text-primary" />
            Today&apos;s &amp; Upcoming Classes
          </CardTitle>
          <CardDescription>
            Live class schedule and upcoming sessions
          </CardDescription>
        </div>

        {timetableEnabled && (
          <Select
            value={String(daysAhead)}
            onValueChange={(val) => setDaysAhead(Number(val))}
          >
            <SelectTrigger className="w-28 h-8 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="3">Next 3 days</SelectItem>
              <SelectItem value="7">Next 7 days</SelectItem>
              <SelectItem value="14">Next 14 days</SelectItem>
            </SelectContent>
          </Select>
        )}
      </CardHeader>

      <CardContent className="space-y-5 flex-1">
        {!timetableEnabled ? (
          <div className="rounded-lg border border-dashed border-border p-6 text-center text-xs text-muted-foreground">
            Timetable feature is not enabled on your institution&apos;s current plan.
          </div>
        ) : (
          <>
            {/* Today's Classes */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Today ({todayClasses.length})
              </h4>
              {todayClasses.length === 0 ? (
                <p className="text-xs text-muted-foreground rounded-lg border border-dashed border-border/70 p-3 text-center">
                  No classes scheduled for today.
                </p>
              ) : (
                <div className="space-y-2">
                  {todayClasses.map((item) => (
                    <ClassScheduleRow key={`${item.timetableId}-${item.date}`} item={item} />
                  ))}
                </div>
              )}
            </div>

            {/* Upcoming Classes */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Upcoming ({upcomingClasses.length})
              </h4>
              {upcomingClasses.length === 0 ? (
                <p className="text-xs text-muted-foreground rounded-lg border border-dashed border-border/70 p-3 text-center">
                  No upcoming classes in the next {daysAhead} days.
                </p>
              ) : (
                <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                  {upcomingClasses.map((item) => (
                    <ClassScheduleRow key={`${item.timetableId}-${item.date}`} item={item} />
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}

function ClassScheduleRow({ item }: { item: StudentScheduledClassItem }) {
  return (
    <div className="rounded-lg border border-border/70 bg-muted/20 p-3 flex items-start justify-between gap-3">
      <div className="space-y-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <BookOpen className="h-3.5 w-3.5 text-primary shrink-0" />
          <span className="text-sm font-semibold text-foreground truncate">
            {item.subject?.name || "Subject"}
          </span>
          {item.subject?.code && (
            <Badge variant="outline" className="text-[10px] font-mono h-4 px-1.5">
              {item.subject.code}
            </Badge>
          )}
          {item.tag && (
            <Badge variant="secondary" className="text-[10px] h-4 px-1.5">
              {item.tag}
            </Badge>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {item.day}, {item.date} ({item.startTime}–{item.endTime})
          </span>
          {item.teacher?.name && (
            <span className="inline-flex items-center gap-1">
              <UserCheck className="h-3 w-3" />
              {item.teacher.name}
              {item.teacher.isSubstitute && " (Sub)"}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col items-end gap-1 shrink-0">
        {getLiveStatusBadge(item.liveStatus)}
        <span className="text-[11px] font-mono text-muted-foreground">
          {item.slot}
        </span>
      </div>
    </div>
  );
}
