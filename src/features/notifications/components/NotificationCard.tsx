"use client";

import React from "react";
import {
  Bell,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  GraduationCap,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { NotificationItem } from "../types/notification.types";
import {
  formatNotificationTimestamp,
  getNotificationTypeStyle,
} from "../utils/format-notification";

interface NotificationCardProps {
  notification: NotificationItem;
  onMarkAsRead: (id: string) => void;
  isMarkingRead?: boolean;
}

function NotificationToneIcon({
  tone,
}: {
  tone: "success" | "destructive" | "warning" | "info";
}) {
  switch (tone) {
    case "success":
      return <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />;
    case "destructive":
      return <XCircle className="h-4 w-4 text-destructive" />;
    case "warning":
      return <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />;
    default:
      return <Bell className="h-4 w-4 text-primary" />;
  }
}

export function NotificationCard({
  notification,
  onMarkAsRead,
  isMarkingRead = false,
}: NotificationCardProps) {
  const typeStyle = getNotificationTypeStyle(notification.type);
  const metadata = notification.metadata;
  const dateRange =
    metadata?.startDate && metadata?.endDate
      ? metadata.startDate === metadata.endDate
        ? metadata.startDate
        : `${metadata.startDate} to ${metadata.endDate}`
      : metadata?.startDate || null;

  return (
    <article
      className={cn(
        "group relative flex flex-col sm:flex-row sm:items-start justify-between gap-4 rounded-xl border p-4 transition-colors",
        notification.isRead
          ? "border-border/70 bg-card text-card-foreground"
          : "border-primary/30 bg-primary/5 dark:bg-primary/10 text-card-foreground shadow-2xs",
      )}
    >
      <div className="flex items-start gap-3.5 min-w-0">
        <div
          className={cn(
            "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border",
            notification.isRead
              ? "border-border bg-muted/60"
              : "border-primary/20 bg-background",
          )}
        >
          <NotificationToneIcon tone={typeStyle.iconTone} />
        </div>

        <div className="min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            {!notification.isRead && (
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-primary"
                aria-label="Unread notification"
              />
            )}
            <h3
              className={cn(
                "text-sm leading-snug",
                notification.isRead ? "font-medium" : "font-semibold",
              )}
            >
              {notification.title}
            </h3>
            <Badge
              variant="outline"
              className={cn("text-[11px] font-medium", typeStyle.badgeClass)}
            >
              {typeStyle.label}
            </Badge>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed">
            {notification.message}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {formatNotificationTimestamp(notification.createdAt)}
            </span>

            {metadata?.classLabel && (
              <span className="inline-flex items-center gap-1">
                <GraduationCap className="h-3.5 w-3.5" />
                {metadata.classLabel}
              </span>
            )}

            {dateRange && (
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {dateRange}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
        {!notification.isRead ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isMarkingRead}
            onClick={() => onMarkAsRead(notification.id)}
            className="h-8 text-xs gap-1.5"
            aria-label={`Mark notification "${notification.title}" as read`}
          >
            <Check className="h-3.5 w-3.5" />
            Mark as read
          </Button>
        ) : (
          <span className="text-xs text-muted-foreground px-2 py-1">
            Read
          </span>
        )}
      </div>
    </article>
  );
}
