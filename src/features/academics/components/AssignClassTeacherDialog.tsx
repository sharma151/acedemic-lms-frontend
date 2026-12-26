"use client";

import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Loader2, UserX } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  assignClassTeacherSchema,
  AssignClassTeacherFormData,
} from "../schemas/academics";
import { ClassSection, TeacherListItem } from "../types";
import { useAssignClassTeacher } from "../api/classes";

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

  const initialData: AssignClassTeacherFormData = {
    classTeacherId: classSection.classTeacherId ?? null,
  };

  const onSubmit = (data: AssignClassTeacherFormData) => {
    mutation.mutate(
      {
        id: classSection.id,
        classTeacherId: data.classTeacherId || null,
      },
      { onSuccess: () => onOpenChange(false) },
    );
  };

  const classLabel = `${classSection.name}${
    classSection.section ? ` (${classSection.section})` : ""
  }`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[440px]">
        <DialogHeader>
          <DialogTitle>Assign Class Teacher</DialogTitle>
          <DialogDescription>
            Designate a Class Teacher for <strong>{classLabel}</strong> to
            receive and review student leave requests. Select &quot;Unassign&quot;
            to remove the current Class Teacher.
          </DialogDescription>
        </DialogHeader>

        <Form
          schema={assignClassTeacherSchema}
          onSubmit={onSubmit}
          options={{
            defaultValues: initialData,
            values: initialData,
          }}
        >
          {(form) => (
            <div className="space-y-4 pt-2">
              <FormField
                control={form.control}
                name="classTeacherId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Class Teacher</FormLabel>
                    <Select
                      onValueChange={(val) =>
                        field.onChange(val === "__unassign__" ? null : val)
                      }
                      value={field.value ?? "__unassign__"}
                      disabled={isLoadingTeachers}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue
                            placeholder={
                              isLoadingTeachers
                                ? "Loading teachers..."
                                : "Select a teacher"
                            }
                          />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="__unassign__">
                          <span className="flex items-center gap-2 text-muted-foreground">
                            <UserX className="h-4 w-4" />
                            Unassign Class Teacher
                          </span>
                        </SelectItem>
                        {teachers.map((t) => (
                          <SelectItem key={t.id} value={t.id}>
                            {t.firstName} {t.lastName} ({t.email})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex justify-end pt-2 space-x-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onOpenChange(false)}
                  disabled={mutation.isPending}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={mutation.isPending}>
                  {mutation.isPending && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  Save Assignment
                </Button>
              </div>
            </div>
          )}
        </Form>
      </DialogContent>
    </Dialog>
  );
};
