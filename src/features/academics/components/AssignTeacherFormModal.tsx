"use client";

import React from "react";
import { z } from "zod";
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
import { UserX } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DialogSubmitFooter } from "@/components/common/DialogSubmitFooter";

const teacherSelectionSchema = z.object({
  teacherId: z.string().nullable().optional(),
});

type TeacherSelectionFormData = z.infer<typeof teacherSelectionSchema>;

export interface AssignableTeacherOption {
  id: string;
  firstName: string;
  lastName: string;
  email?: string;
}

interface AssignTeacherFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: React.ReactNode;
  fieldLabel: string;
  unassignLabel: string;
  teachers: AssignableTeacherOption[];
  initialTeacherId?: string | null;
  isLoadingTeachers?: boolean;
  isPending: boolean;
  onSubmitTeacher: (teacherId: string | null) => void;
}

/**
 * Shared modal for assigning or unassigning a teacher to a class or subject.
 */
export function AssignTeacherFormModal({
  open,
  onOpenChange,
  title,
  description,
  fieldLabel,
  unassignLabel,
  teachers,
  initialTeacherId = null,
  isLoadingTeachers = false,
  isPending,
  onSubmitTeacher,
}: AssignTeacherFormModalProps) {
  const initialData: TeacherSelectionFormData = {
    teacherId: initialTeacherId ?? null,
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[440px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <Form
          schema={teacherSelectionSchema}
          onSubmit={(data) => onSubmitTeacher(data.teacherId || null)}
          options={{
            defaultValues: initialData,
            values: initialData,
          }}
        >
          {(form) => (
            <div className="space-y-4 pt-2">
              <FormField
                control={form.control}
                name="teacherId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{fieldLabel}</FormLabel>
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
                            {unassignLabel}
                          </span>
                        </SelectItem>
                        {teachers.map((t) => (
                          <SelectItem key={t.id} value={t.id}>
                            {t.firstName} {t.lastName}
                            {t.email ? ` (${t.email})` : ""}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <DialogSubmitFooter
                onCancel={() => onOpenChange(false)}
                isPending={isPending}
                submitLabel="Save Assignment"
                pendingLabel="Saving..."
              />
            </div>
          )}
        </Form>
      </DialogContent>
    </Dialog>
  );
}
