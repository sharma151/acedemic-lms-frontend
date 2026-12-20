"use client";

import React, { useState, useRef, useEffect } from "react";
import { UseFormReturn } from "react-hook-form";
import { Loader2, Search, CheckCircle2 } from "lucide-react";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useDebounce } from "@/hooks/use-debounce";
import { useStudents } from "@/features/students/api/students";
import { useAppAbility } from "@/components/providers/AbilityProvider";
import type { Student } from "@/features/students/types";
import type { AddUserFormData } from "../schemas/userSchemas";

interface ParentStudentFieldsProps {
  form: UseFormReturn<AddUserFormData>;
}

export function ParentStudentFields({ form }: ParentStudentFieldsProps) {
  const ability = useAppAbility();
  const canReadStudents = ability.can("read", "Student");

  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(
    null,
  );
  const containerRef = useRef<HTMLDivElement>(null);

  const studentName = form.watch("student.name") || "";
  const studentClass = form.watch("student.class") || "";
  const studentSec = form.watch("student.sec") || "";

  const debouncedName = useDebounce(studentName.trim(), 300);

  const { data: studentsResponse, isFetching } = useStudents(
    {
      search: debouncedName || undefined,
      className: studentClass.trim() || undefined,
      section: studentSec.trim() || undefined,
      limit: 10,
    },
    {
      enabled: canReadStudents && showSuggestions && debouncedName.length > 0,
    },
  );

  const suggestions = studentsResponse?.data || [];

  // Close suggestions dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelectStudent = (student: Student) => {
    const fullName =
      `${student.user?.firstName || ""} ${student.user?.lastName || ""}`.trim() ||
      student.user?.email ||
      "";
    const className = student.currentEnrollment?.class?.name || "";
    const section = student.currentEnrollment?.class?.section || "";
    const rollNumber = student.currentEnrollment?.rollNumber;

    form.setValue("student.name", fullName, { shouldValidate: true });
    if (className) {
      form.setValue("student.class", className, { shouldValidate: true });
    }
    form.setValue("student.sec", section, { shouldValidate: true });
    if (rollNumber !== undefined && rollNumber !== null) {
      form.setValue("student.rollNo", rollNumber, { shouldValidate: true });
    }
    form.clearErrors("student");
    setSelectedStudentId(student.id);
    setShowSuggestions(false);
  };

  return (
    <div className="rounded-lg border border-border/80 bg-muted/30 p-4 space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h4 className="text-sm font-semibold text-foreground">
            Student Details
          </h4>
          <p className="text-xs text-muted-foreground">
            Search an existing student by name to auto-fill, or type manually if
            not listed.
          </p>
        </div>
        {selectedStudentId && (
          <Badge
            variant="outline"
            className="border-emerald-200 bg-emerald-50 text-emerald-700 text-[11px] shrink-0"
          >
            <CheckCircle2 className="h-3 w-3 mr-1" />
            Matched
          </Badge>
        )}
      </div>

      {/* Student Name Combobox / Free-Text Input */}
      <div ref={containerRef} className="relative">
        <FormField
          control={form.control}
          name="student.name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                Student Name <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
                  <Input
                    placeholder="Type student name to search or enter manually..."
                    className="pl-9 bg-background"
                    autoComplete="off"
                    {...field}
                    onFocus={() => setShowSuggestions(true)}
                    onChange={(e) => {
                      setSelectedStudentId(null);
                      setShowSuggestions(true);
                      field.onChange(e);
                    }}
                  />
                  {isFetching && (
                    <Loader2 className="absolute right-3 top-2.5 h-4 w-4 animate-spin text-muted-foreground" />
                  )}
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {showSuggestions && canReadStudents && debouncedName.length > 0 && (
          <div className="absolute z-50 mt-1 w-full rounded-md border border-border bg-popover text-popover-foreground shadow-md max-h-56 overflow-y-auto">
            {isFetching ? (
              <div className="px-3 py-2.5 text-xs text-muted-foreground flex items-center gap-2">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Searching students...
              </div>
            ) : suggestions.length > 0 ? (
              <div className="py-1">
                {suggestions.map((student) => {
                  const fullName =
                    `${student.user?.firstName || ""} ${student.user?.lastName || ""}`.trim() ||
                    student.user?.email ||
                    "Unnamed Student";
                  const clsName = student.currentEnrollment?.class?.name;
                  const secName = student.currentEnrollment?.class?.section;
                  const rollNo = student.currentEnrollment?.rollNumber;

                  return (
                    <button
                      key={student.id}
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        handleSelectStudent(student);
                      }}
                      className="w-full text-left px-3 py-2 text-xs hover:bg-accent hover:text-accent-foreground transition-colors flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-foreground truncate">
                          {fullName}
                        </p>
                        <p className="text-[11px] text-muted-foreground truncate">
                          {student.admissionNumber
                            ? `Adm: ${student.admissionNumber}`
                            : student.user?.email}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {clsName && (
                          <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                            {clsName}
                            {secName ? ` - ${secName}` : ""}
                          </Badge>
                        )}
                        {rollNo !== undefined && rollNo !== null && (
                          <Badge variant="outline" className="text-[10px] px-1.5 py-0 font-mono">
                            Roll {rollNo}
                          </Badge>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="px-3 py-2.5 text-xs text-muted-foreground">
                No existing student found for &quot;{debouncedName}&quot;.
                Continue typing to enter manually.
              </div>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="student.class"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                Class <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="Class 4 or Grade 1"
                  className="bg-background"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="student.sec"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                Section{" "}
                <span className="text-xs text-muted-foreground font-normal">
                  (Optional)
                </span>
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="A"
                  className="bg-background"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="student.rollNo"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                Roll No <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  type="number"
                  min={1}
                  placeholder="8"
                  className="bg-background"
                  {...field}
                  value={field.value ?? ""}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="student.relationship"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                Relationship{" "}
                <span className="text-xs text-muted-foreground font-normal">
                  (Optional)
                </span>
              </FormLabel>
              <Select
                onValueChange={(val) =>
                  field.onChange(val === "__none__" ? "" : val)
                }
                value={field.value || "__none__"}
              >
                <FormControl>
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="Select relationship" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="__none__">Not specified</SelectItem>
                  <SelectItem value="FATHER">FATHER</SelectItem>
                  <SelectItem value="MOTHER">MOTHER</SelectItem>
                  <SelectItem value="GUARDIAN">GUARDIAN</SelectItem>
                  <SelectItem value="OTHER">OTHER</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  );
}
