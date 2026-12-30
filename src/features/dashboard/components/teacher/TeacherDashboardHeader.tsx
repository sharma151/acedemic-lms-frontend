"use client";

import React from "react";
import { UserCheck, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAssignedClasses } from "@/hooks/use-assigned-classes";
import type {
  TeacherDashboardInfo,
  StudentDashboardDateContext,
  AcademicYearSummary,
} from "../../types";

interface TeacherDashboardHeaderProps {
  teacher: TeacherDashboardInfo;
  dateContext?: StudentDashboardDateContext;
  academicYear?: AcademicYearSummary;
  selectedClassKey: string;
  onClassFilterChange: (key: string) => void;
}

export function TeacherDashboardHeader({
  teacher,
  academicYear,
  selectedClassKey,
  onClassFilterChange,
}: TeacherDashboardHeaderProps) {
  const assignedClasses = useAssignedClasses();

  return (
    <Card className="border-border/80 bg-card shadow-2xs">
      <CardContent className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20">
            <UserCheck className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center flex-wrap gap-2">
              <h2 className="text-base sm:text-lg font-semibold text-foreground">
                {teacher.name}
              </h2>
              <Badge variant="secondary" className="text-[11px]">
                Faculty
              </Badge>
              {academicYear?.name && (
                <Badge variant="outline" className="text-[11px] font-mono">
                  <Calendar className="h-3 w-3 mr-1" />
                  Session {academicYear.name}
                </Badge>
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              {teacher.email}
              {assignedClasses.length > 0 &&
                ` · ${assignedClasses.length} assigned ${
                  assignedClasses.length === 1 ? "class" : "classes"
                }`}
            </p>
          </div>
        </div>

        {assignedClasses.length > 0 && (
          <div className="flex flex-wrap items-center gap-3">
            <Select
              value={selectedClassKey}
              onValueChange={onClassFilterChange}
            >
              <SelectTrigger className="w-48 h-9 bg-background text-xs">
                <SelectValue placeholder="All Assigned Classes" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All Assigned Classes</SelectItem>
                {assignedClasses.map((cls) => (
                  <SelectItem key={cls.id} value={cls.id}>
                    Class {cls.name}
                    {cls.section ? ` — ${cls.section}` : ""}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
