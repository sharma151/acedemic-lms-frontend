"use client";

import React, { useState } from "react";
import { Search, ClipboardList } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { useDebounce } from "@/hooks/use-debounce";
import { useStudentAttendanceRecords } from "../../api/dashboard";
import type {
  StudentAttendanceRecordItem,
  StudentAttendanceStatus,
} from "../../types";

function getStatusBadgeClass(status: StudentAttendanceStatus) {
  switch (status) {
    case "PRESENT":
      return "border-emerald-500/30 bg-emerald-500/15 text-emerald-700 dark:text-emerald-400";
    case "ABSENT":
      return "border-rose-500/30 bg-rose-500/15 text-rose-700 dark:text-rose-400";
    case "LATE":
      return "border-amber-500/30 bg-amber-500/15 text-amber-700 dark:text-amber-400";
    case "EXCUSED":
      return "border-blue-500/30 bg-blue-500/15 text-blue-700 dark:text-blue-400";
  }
}

export function StudentAttendanceRecordsCard() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [status, setStatus] = useState<string>("ALL");
  const [subjectSearch, setSubjectSearch] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const debouncedSubject = useDebounce(subjectSearch.trim(), 300);

  const { data: response, isLoading } = useStudentAttendanceRecords({
    page,
    limit,
    status: status !== "ALL" ? (status as StudentAttendanceStatus) : undefined,
    subjectName: debouncedSubject || undefined,
    startDate: startDate || undefined,
    endDate: endDate || undefined,
  });

  const records = response?.data?.records || [];
  const metadata = response?.metadata;

  const columns: ColumnDef<StudentAttendanceRecordItem>[] = [
    {
      header: "Date",
      cell: (row) => (
        <span className="font-mono text-xs font-medium text-foreground">
          {row.date}
        </span>
      ),
    },
    {
      header: "Subject",
      cell: (row) => (
        <div className="flex flex-col">
          <span className="text-sm font-medium text-foreground">
            {row.subject?.name || "General"}
          </span>
          {row.subject?.code && (
            <span className="text-[11px] font-mono text-muted-foreground">
              {row.subject.code}
            </span>
          )}
        </div>
      ),
    },
    {
      header: "Period",
      cell: (row) =>
        row.period ? (
          <span className="text-xs text-muted-foreground">
            {row.period.name} ({row.period.startTime}–{row.period.endTime})
          </span>
        ) : (
          <span className="text-xs text-muted-foreground">—</span>
        ),
    },
    {
      header: "Status",
      cell: (row) => (
        <Badge
          variant="outline"
          className={`text-[11px] ${getStatusBadgeClass(row.status)}`}
        >
          {row.status}
        </Badge>
      ),
    },
    {
      header: "Marked By",
      cell: (row) => (
        <span className="text-xs text-muted-foreground">
          {row.markedBy?.name || "—"}
        </span>
      ),
    },
  ];

  return (
    <Card className="border-border/80 shadow-2xs">
      <CardHeader className="pb-4">
        <CardTitle className="text-base flex items-center gap-2">
          <ClipboardList className="h-4 w-4 text-primary" />
          Attendance Records
        </CardTitle>
        <CardDescription>
          Filter your attendance history by subject, status, or date range
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
            <Input
              placeholder="Filter by subject..."
              value={subjectSearch}
              onChange={(e) => {
                setSubjectSearch(e.target.value);
                setPage(1);
              }}
              className="pl-9 bg-background text-xs"
            />
          </div>

          <Select
            value={status}
            onValueChange={(val) => {
              setStatus(val);
              setPage(1);
            }}
          >
            <SelectTrigger className="bg-background text-xs">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Statuses</SelectItem>
              <SelectItem value="PRESENT">Present</SelectItem>
              <SelectItem value="ABSENT">Absent</SelectItem>
              <SelectItem value="LATE">Late</SelectItem>
              <SelectItem value="EXCUSED">Excused</SelectItem>
            </SelectContent>
          </Select>

          <Input
            type="date"
            aria-label="Start date"
            value={startDate}
            onChange={(e) => {
              setStartDate(e.target.value);
              setPage(1);
            }}
            className="bg-background text-xs"
          />

          <Input
            type="date"
            aria-label="End date"
            value={endDate}
            onChange={(e) => {
              setEndDate(e.target.value);
              setPage(1);
            }}
            className="bg-background text-xs"
          />
        </div>

        <DataTable
          data={records}
          columns={columns}
          isLoading={isLoading}
          emptyMessage="No attendance records found matching your filters."
          showPagination={true}
          currentPage={metadata?.currentPage || page}
          totalPages={metadata?.totalPage || 1}
          totalItems={metadata?.totalData || records.length}
          pageSize={metadata?.perPage || limit}
          onPageChange={setPage}
          onPageSizeChange={(size) => {
            setLimit(size);
            setPage(1);
          }}
        />
      </CardContent>
    </Card>
  );
}
