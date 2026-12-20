"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ClassOption {
  id: string;
  name: string;
}

interface SectionOption {
  id: string;
  name: string;
}

interface PeriodOption {
  id: string;
  name: string;
}

interface ClassRegisterFilterBarProps {
  selectedDate: string;
  onDateChange: (date: string) => void;
  selectedClassId: string;
  onClassChange: (classId: string) => void;
  selectedSectionId: string;
  onSectionChange: (sectionId: string) => void;
  selectedPeriodId: string;
  onPeriodChange: (periodId: string) => void;
  classes: ClassOption[];
  availableSections: SectionOption[];
  periods: PeriodOption[];
  isLoadingFilters: boolean;
}

export function ClassRegisterFilterBar({
  selectedDate,
  onDateChange,
  selectedClassId,
  onClassChange,
  selectedSectionId,
  onSectionChange,
  selectedPeriodId,
  onPeriodChange,
  classes,
  availableSections,
  periods,
  isLoadingFilters,
}: ClassRegisterFilterBarProps) {
  const shiftDate = (days: number) => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + days);
    onDateChange(d.toISOString().split("T")[0]);
  };

  return (
    <div className="bg-card rounded-xl p-5 border border-border/80 shadow-xs">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Date Selector */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">
            Date
          </label>
          <div className="flex items-center gap-1.5 bg-background border border-input rounded-xl px-2 py-1">
            <button
              type="button"
              onClick={() => shiftDate(-1)}
              className="p-1 rounded text-muted-foreground hover:text-foreground hover:bg-muted cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => onDateChange(e.target.value)}
              className="bg-transparent text-xs font-medium text-foreground w-full focus:outline-none text-center cursor-pointer"
            />
            <button
              type="button"
              onClick={() => shiftDate(1)}
              className="p-1 rounded text-muted-foreground hover:text-foreground hover:bg-muted cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Class Select */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">
            Class
          </label>
          <Select value={selectedClassId} onValueChange={onClassChange}>
            <SelectTrigger className="w-full bg-background border-input rounded-xl text-xs">
              <SelectValue
                placeholder={isLoadingFilters ? "Loading classes..." : "Select Class"}
              />
            </SelectTrigger>
            <SelectContent>
              {classes.map((cls) => (
                <SelectItem key={cls.id} value={cls.id} className="text-xs">
                  {cls.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Section Select */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">
            Section
          </label>
          <Select
            value={selectedSectionId}
            onValueChange={onSectionChange}
            disabled={availableSections.length === 0}
          >
            <SelectTrigger className="w-full bg-background border-input rounded-xl text-xs">
              <SelectValue
                placeholder={
                  availableSections.length === 0 ? "No sections" : "Select Section"
                }
              />
            </SelectTrigger>
            <SelectContent>
              {availableSections.map((sec) => (
                <SelectItem key={sec.id} value={sec.id} className="text-xs">
                  {sec.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Period Select */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">
            Period / Session
          </label>
          <Select value={selectedPeriodId} onValueChange={onPeriodChange}>
            <SelectTrigger className="w-full bg-background border-input rounded-xl text-xs">
              <SelectValue placeholder="Select Period" />
            </SelectTrigger>
            <SelectContent>
              {periods.map((p) => (
                <SelectItem key={p.id} value={p.id} className="text-xs">
                  {p.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
