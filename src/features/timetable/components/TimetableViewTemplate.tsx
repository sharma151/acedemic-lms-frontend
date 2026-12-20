"use client";

import React, { useState, useMemo } from "react";
import { Calendar, Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useGetConfigurations } from "../api/timetable";
import { ScheduleMatrixTab } from "./ScheduleMatrixTab";
import { useAppAbility } from "@/components/providers/AbilityProvider";

export const TimetableViewTemplate = () => {
  const ability = useAppAbility();
  const canReadConfig = ability.can("read", "TimetableConfiguration");

  const { data: response, isLoading } = useGetConfigurations(
    { limit: 50 },
    { enabled: canReadConfig },
  );
  const configurations = useMemo(() => response?.data || [], [response]);

  const defaultConfigId = useMemo(() => {
    const activeDefault =
      configurations.find((c) => c.isDefault && c.status === "ACTIVE") ||
      configurations.find((c) => c.isDefault) ||
      configurations.find((c) => c.status === "ACTIVE") ||
      configurations[0];
    return activeDefault?.id || "";
  }, [configurations]);

  const [selectedConfigId, setSelectedConfigId] = useState<string>("");
  const activeConfigId = selectedConfigId || defaultConfigId;

  if (canReadConfig && isLoading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-teal-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/60">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium tracking-wide bg-primary/10 text-primary border border-primary/20">
              <Calendar className="h-3 w-3" />
              WEEKLY SCHEDULE
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground mt-1">
            Timetable
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            View class and teacher weekly schedules.
          </p>
        </div>

        {canReadConfig && configurations.length > 1 && (
          <div className="w-full sm:w-64">
            <Select value={activeConfigId} onValueChange={setSelectedConfigId}>
              <SelectTrigger className="bg-white">
                <SelectValue placeholder="Select Timetable" />
              </SelectTrigger>
              <SelectContent>
                {configurations.map((cfg) => (
                  <SelectItem key={cfg.id} value={cfg.id}>
                    {cfg.name}
                    {cfg.academicYear?.name ? ` (${cfg.academicYear.name})` : ""}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>

      {canReadConfig && !activeConfigId ? (
        <Card className="flex flex-col items-center justify-center p-12 text-center">
          <Calendar className="h-10 w-10 text-muted-foreground/50 mb-3" />
          <h3 className="text-lg font-semibold text-foreground">
            No Timetable Available
          </h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-sm">
            Your institution has not published an active timetable configuration yet.
          </p>
        </Card>
      ) : (
        <ScheduleMatrixTab configurationId={activeConfigId || undefined} />
      )}
    </div>
  );
};
