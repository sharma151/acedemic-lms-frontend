"use client";

import React from "react";
import { Badge } from "@/components/ui/badge";
import type { ClassLiveStatus } from "../types";

export function ClassLiveStatusBadge({ status }: { status: ClassLiveStatus }) {
  switch (status) {
    case "ONGOING":
      return (
        <Badge className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/30 text-[10px]">
          ONGOING
        </Badge>
      );
    case "UPCOMING":
      return (
        <Badge className="bg-blue-500/15 text-blue-700 dark:text-blue-400 border-blue-500/30 text-[10px]">
          UPCOMING
        </Badge>
      );
    default:
      return (
        <Badge variant="secondary" className="text-[10px]">
          COMPLETED
        </Badge>
      );
  }
}
