"use client";

import React from "react";
import { Filter } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { NOTIFICATION_TYPE_OPTIONS } from "../utils/format-notification";

export type ReadStatusFilter = "all" | "unread" | "read";

interface NotificationFiltersBarProps {
  readFilter: ReadStatusFilter;
  onReadFilterChange: (value: ReadStatusFilter) => void;
  typeFilter: string;
  onTypeFilterChange: (value: string) => void;
  unreadCount: number;
}

export function NotificationFiltersBar({
  readFilter,
  onReadFilterChange,
  typeFilter,
  onTypeFilterChange,
  unreadCount,
}: NotificationFiltersBarProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <Tabs
        value={readFilter}
        onValueChange={(value) => onReadFilterChange(value as ReadStatusFilter)}
      >
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="unread" className="gap-1.5">
            Unread
            {unreadCount > 0 && (
              <span className="rounded-full bg-primary/15 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                {unreadCount}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="read">Read</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="flex items-center gap-2">
        <Filter className="h-4 w-4 text-muted-foreground hidden sm:block" />
        <Select value={typeFilter} onValueChange={onTypeFilterChange}>
          <SelectTrigger
            className="w-full sm:w-48 h-9 text-xs"
            aria-label="Filter notifications by type"
          >
            <SelectValue placeholder="All types" />
          </SelectTrigger>
          <SelectContent>
            {NOTIFICATION_TYPE_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
