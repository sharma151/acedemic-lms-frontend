"use client";

import React from "react";
import { Loader2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SectionOption {
  id: string;
  section?: string | null;
}

interface ScheduleFilterBarProps {
  showClassSectionDropdowns: boolean;
  isSingleAssignedClass: boolean;
  effectiveClassName?: string;
  effectiveSectionId: string;
  uniqueClassNames: string[];
  availableSections: SectionOption[];
  onClassNameChange: (name: string) => void;
  onSectionIdChange: (id: string) => void;
  renderTeacherSearch: () => React.ReactNode;
  isLoadingMatrix: boolean;
}

export function ScheduleFilterBar({
  showClassSectionDropdowns,
  isSingleAssignedClass,
  effectiveClassName,
  effectiveSectionId,
  uniqueClassNames,
  availableSections,
  onClassNameChange,
  onSectionIdChange,
  renderTeacherSearch,
  isLoadingMatrix,
}: ScheduleFilterBarProps) {
  return (
    <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-4 bg-slate-50 p-4 rounded-lg border border-slate-100">
      {showClassSectionDropdowns && (
        <>
          <div className="items-center gap-3">
            <span className="text-sm font-medium text-slate-700 whitespace-nowrap">
              Class:
            </span>
            <Select
              value={effectiveClassName || ""}
              onValueChange={onClassNameChange}
              disabled={isSingleAssignedClass}
            >
              <SelectTrigger className="w-full sm:w-48 bg-white">
                <SelectValue placeholder="Select a class" />
              </SelectTrigger>
              <SelectContent>
                {uniqueClassNames.map((name) => (
                  <SelectItem key={name} value={name}>
                    {name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="items-center gap-3">
            <span className="text-sm font-medium text-slate-700 whitespace-nowrap">
              Section:
            </span>
            <Select
              value={effectiveSectionId}
              onValueChange={onSectionIdChange}
              disabled={isSingleAssignedClass || !effectiveClassName}
            >
              <SelectTrigger className="w-full sm:w-48 bg-white">
                <SelectValue placeholder="Select a section" />
              </SelectTrigger>
              <SelectContent>
                {availableSections.map((cls) => (
                  <SelectItem key={cls.id} value={cls.id}>
                    {cls.section || "N/A"}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </>
      )}

      <div className="items-center gap-3">
        <span className="text-sm font-medium text-slate-700 whitespace-nowrap">
          Teacher:
        </span>
        {renderTeacherSearch()}
      </div>

      {isLoadingMatrix && (
        <Loader2 className="h-4 w-4 animate-spin text-slate-400 ml-auto" />
      )}
    </div>
  );
}
