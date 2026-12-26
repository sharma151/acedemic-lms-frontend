"use client";

import React from "react";
import { Subject } from "../types";
import { useAssignTeacher } from "../api/subjects";
import { AssignTeacherFormModal } from "./AssignTeacherFormModal";

interface AssignTeacherDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  subject: Subject | null;
  teachers: { id: string; firstName: string; lastName: string }[];
}

export const AssignTeacherDialog = ({
  open,
  onOpenChange,
  subject,
  teachers,
}: AssignTeacherDialogProps) => {
  const mutation = useAssignTeacher();

  if (!subject) return null;

  return (
    <AssignTeacherFormModal
      open={open}
      onOpenChange={onOpenChange}
      title="Assign Teacher"
      description={
        <>
          Assign or reassign a teacher to <strong>{subject.name}</strong>.
          Select &quot;Unassign&quot; to remove the current teacher.
        </>
      }
      fieldLabel="Teacher"
      unassignLabel="Unassign Teacher"
      teachers={teachers}
      initialTeacherId={subject.teacherId ?? null}
      isPending={mutation.isPending}
      onSubmitTeacher={(teacherId) => {
        mutation.mutate(
          { id: subject.id, data: { teacherId } },
          { onSuccess: () => onOpenChange(false) },
        );
      }}
    />
  );
};
