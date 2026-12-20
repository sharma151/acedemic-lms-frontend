"use client";

import React, { useState } from "react";
import { Loader2, Save, CheckCircle2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  useTeacherAttendanceRegister,
  useSubmitTeacherAttendance,
} from "../../api/teacher-dashboard";
import type { StudentAttendanceStatus } from "../../types";
import type { RegisterTarget } from "./TeacherTodayClassesCard";

interface TeacherRegisterDialogProps {
  target: RegisterTarget | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function TeacherRegisterDialog({
  target,
  open,
  onOpenChange,
}: TeacherRegisterDialogProps) {
  const [draftStatuses, setDraftStatuses] = useState<
    Record<string, StudentAttendanceStatus>
  >({});

  const { data: register, isLoading } = useTeacherAttendanceRegister(
    {
      date: target?.date || "",
      className: target?.className || "",
      section: target?.section,
      periodName: target?.periodName,
    },
    { enabled: open && Boolean(target?.date && target?.className) },
  );

  const submitMutation = useSubmitTeacherAttendance();

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setDraftStatuses({});
    }
    onOpenChange(nextOpen);
  };

  const handleSave = () => {
    if (!register) return;
    const records = register.students.map((st) => ({
      studentId: st.studentId,
      status: draftStatuses[st.studentId] || st.status || "PRESENT",
      ...(st.note ? { note: st.note } : {}),
    }));

    submitMutation.mutate(
      {
        date: register.date,
        classId: register.class.id,
        sectionId: register.section.id,
        periodId: register.period?.id,
        records,
      },
      {
        onSuccess: () => handleOpenChange(false),
      },
    );
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[85vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            Attendance Register
            {register?.isSubmitted && (
              <Badge
                variant="outline"
                className="border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-[11px]"
              >
                <CheckCircle2 className="h-3 w-3 mr-1" />
                Submitted
              </Badge>
            )}
          </DialogTitle>
          <DialogDescription>
            {target
              ? `Class ${target.className}${target.section ? ` - ${target.section}` : ""} · ${target.date}${target.periodName ? ` · ${target.periodName}` : ""}`
              : ""}
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto py-2 space-y-2">
          {isLoading ? (
            <div className="py-12 flex justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          ) : !register || register.students.length === 0 ? (
            <div className="py-10 text-center text-xs text-muted-foreground">
              No enrolled students found for this class session.
            </div>
          ) : (
            register.students.map((st) => {
              const currentStatus =
                draftStatuses[st.studentId] || st.status || "PRESENT";
              return (
                <div
                  key={st.studentId}
                  className="flex items-center justify-between gap-3 rounded-lg border border-border/70 bg-muted/20 px-3 py-2"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-semibold">
                      {st.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {st.name}
                      </p>
                      <p className="text-[11px] font-mono text-muted-foreground">
                        Roll #{st.rollNo}
                        {st.leaveNotice ? ` · ${st.leaveNotice}` : ""}
                      </p>
                    </div>
                  </div>

                  <Select
                    value={currentStatus}
                    onValueChange={(val) =>
                      setDraftStatuses((prev) => ({
                        ...prev,
                        [st.studentId]: val as StudentAttendanceStatus,
                      }))
                    }
                  >
                    <SelectTrigger className="w-32 h-8 text-xs bg-background">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PRESENT">Present</SelectItem>
                      <SelectItem value="ABSENT">Absent</SelectItem>
                      <SelectItem value="LATE">Late</SelectItem>
                      <SelectItem value="EXCUSED">Excused</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              );
            })
          )}
        </div>

        <DialogFooter className="pt-3 border-t border-border/60">
          <Button
            type="button"
            variant="outline"
            onClick={() => handleOpenChange(false)}
            disabled={submitMutation.isPending}
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleSave}
            disabled={
              submitMutation.isPending ||
              isLoading ||
              !register ||
              register.students.length === 0
            }
          >
            {submitMutation.isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Save className="mr-2 h-4 w-4" />
            )}
            Submit Attendance
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
