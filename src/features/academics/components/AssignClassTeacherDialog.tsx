"use client";

import React from "react";
import { ClassSection, TeacherListItem } from "../types";
import { useAssignClassTeacher } from "../api/classes";
import { AssignTeacherFormModal } from "./AssignTeacherFormModal";

interface AssignClassTeacherDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  classSection: ClassSection | null;
  teachers: TeacherListItem[];
  isLoadingTeachers?: boolean;
}

export const AssignClassTeacherDialog = ({
  open,
  onOpenChange,
  classSection,
  teachers,
  isLoadingTeachers = false,
}: AssignClassTeacherDialogProps) => {
  const mutation = useAssignClassTeacher();

  if (!classSection) return null;

  const classLabel = `${classSection.name}${
    classSection.section ? ` (${classSection.section})` : ""
  }`;

  return (
    <AssignTeacherFormModal
      open={open}
      onOpenChange={onOpenChange}
      title="Assign Class Teacher"
      description={
        <>
          Designate a Class Teacher for <strong>{classLabel}</strong> to receive
          and review student leave requests. Select &quot;Unassign&quot; to
          remove the current Class Teacher.
        </>
      }
      fieldLabel="Class Teacher"
      unassignLabel="Unassign Class Teacher"
      teachers={teachers}
      initialTeacherId={classSection.classTeacherId ?? null}
      isLoadingTeachers={isLoadingTeachers}
      isPending={mutation.isPending}
      onSubmitTeacher={(classTeacherId) => {
        mutation.mutate(
          { id: classSection.id, classTeacherId },
          { onSuccess: () => onOpenChange(false) },
        );
      }}
    />
  );
};
