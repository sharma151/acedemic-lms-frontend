export interface NotificationTypeStyle {
  label: string;
  badgeClass: string;
  iconTone: "success" | "destructive" | "warning" | "info";
}

const TYPE_STYLE_MAP: Record<string, NotificationTypeStyle> = {
  STUDENT_LEAVE_APPROVED: {
    label: "Leave Approved",
    badgeClass:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    iconTone: "success",
  },
  STUDENT_LEAVE_REJECTED: {
    label: "Leave Rejected",
    badgeClass:
      "border-destructive/30 bg-destructive/10 text-destructive dark:text-destructive",
    iconTone: "destructive",
  },
  STUDENT_LEAVE_APPLIED: {
    label: "Leave Request",
    badgeClass:
      "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400",
    iconTone: "warning",
  },
  ATTENDANCE_MARKED: {
    label: "Attendance",
    badgeClass:
      "border-primary/30 bg-primary/10 text-primary",
    iconTone: "info",
  },
};

export const NOTIFICATION_TYPE_OPTIONS = [
  { value: "ALL", label: "All types" },
  { value: "STUDENT_LEAVE_APPROVED", label: "Leave Approved" },
  { value: "STUDENT_LEAVE_REJECTED", label: "Leave Rejected" },
  { value: "STUDENT_LEAVE_APPLIED", label: "Leave Request" },
  { value: "ATTENDANCE_MARKED", label: "Attendance" },
] as const;

export function getNotificationTypeStyle(type: string): NotificationTypeStyle {
  if (TYPE_STYLE_MAP[type]) {
    return TYPE_STYLE_MAP[type];
  }
  const formattedLabel = type
    .toLowerCase()
    .split("_")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return {
    label: formattedLabel || "Notification",
    badgeClass: "border-border bg-muted text-muted-foreground",
    iconTone: "info",
  };
}

export function formatNotificationTimestamp(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }

  const diffSeconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (diffSeconds >= 0 && diffSeconds < 60) {
    return "Just now";
  }
  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes >= 1 && diffMinutes < 60) {
    return `${diffMinutes}m ago`;
  }
  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours >= 1 && diffHours < 24) {
    return `${diffHours}h ago`;
  }

  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}
