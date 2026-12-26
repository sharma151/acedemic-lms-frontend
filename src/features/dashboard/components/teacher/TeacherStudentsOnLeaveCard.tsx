"use client";

import React, { useState } from "react";
import { CalendarOff, Loader2, UserCheck } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useTeacherStudentsOnLeave } from "../../api/teacher-dashboard";

interface TeacherStudentsOnLeaveCardProps {
  classNameFilter?: string;
  sectionFilter?: string;
}

export function TeacherStudentsOnLeaveCard({
  classNameFilter,
  sectionFilter,
}: TeacherStudentsOnLeaveCardProps) {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const { data, isLoading } = useTeacherStudentsOnLeave({
    className: classNameFilter,
    section: sectionFilter,
    fromDate: fromDate || undefined,
    toDate: toDate || undefined,
  });

  const dateGroups = data?.dates || [];

  return (
    <Card className="border-border/80 shadow-2xs flex flex-col h-full">
      <CardHeader className="pb-3 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
          <div>
            <CardTitle className="text-base flex items-center gap-2">
              <CalendarOff className="h-4 w-4 text-primary" />
              Students on Approved Leave
            </CardTitle>
            <CardDescription>
              Date-wise approved leaves (today &amp; upcoming)
            </CardDescription>
          </div>

          {data && (
            <div className="flex flex-wrap items-center gap-1.5">
              <Badge variant="outline" className="text-[11px] font-mono">
                Today: {data.todayCount}
              </Badge>
              <Badge variant="secondary" className="text-[11px] font-mono">
                Total: {data.totalStudentsOnLeave}
              </Badge>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Input
            type="date"
            aria-label="From date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="h-8 text-xs bg-background"
          />
          <Input
            type="date"
            aria-label="To date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="h-8 text-xs bg-background"
          />
        </div>
      </CardHeader>

      <CardContent className="flex-1">
        {isLoading ? (
          <div className="py-8 flex justify-center">
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
          </div>
        ) : dateGroups.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border p-6 text-center text-xs text-muted-foreground">
            No students on approved leave for the selected range.
          </div>
        ) : (
          <div className="space-y-4 max-h-80 overflow-y-auto pr-1">
            {dateGroups.map((group) => (
              <div key={group.date} className="space-y-2">
                <div className="flex items-center justify-between border-b border-border/60 pb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-foreground">
                      {group.day}, {group.date}
                    </span>
                    {group.isToday && (
                      <Badge className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/30 text-[10px] h-4 px-1.5">
                        Today
                      </Badge>
                    )}
                  </div>
                  <span className="text-[11px] font-mono text-muted-foreground">
                    {group.count} {group.count === 1 ? "student" : "students"}
                  </span>
                </div>

                <div className="space-y-2">
                  {group.students.map((st) => (
                    <div
                      key={`${group.date}-${st.leaveId}`}
                      className="rounded-lg border border-border/70 bg-muted/20 p-2.5 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-medium text-foreground">
                            {st.name}
                          </span>
                          {st.rollNumber !== undefined &&
                            st.rollNumber !== null && (
                              <span className="text-[11px] font-mono text-muted-foreground">
                                #{st.rollNumber}
                              </span>
                            )}
                          <Badge
                            variant="outline"
                            className="text-[10px] h-4 px-1.5"
                          >
                            {st.class.label ||
                              `${st.class.name}${st.class.section ? ` - ${st.class.section}` : ""}`}
                          </Badge>
                        </div>
                        <Badge
                          variant="secondary"
                          className="text-[10px] h-4 px-1.5"
                        >
                          {st.type}
                        </Badge>
                      </div>

                      <p className="text-xs text-muted-foreground">
                        {st.reason} ({st.startDate} to {st.endDate})
                      </p>

                      {st.reviewedBy?.name && (
                        <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                          <UserCheck className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                          <span>Approved by {st.reviewedBy.name}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
