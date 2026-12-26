"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Bell, Check, CheckCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import {
  useMarkAllNotificationsAsRead,
  useMarkNotificationAsRead,
  useNotificationsList,
  useUnreadNotificationCount,
} from "../api/notifications";
import {
  formatNotificationTimestamp,
  getNotificationTypeStyle,
} from "../utils/format-notification";

interface NotificationBellDropdownProps {
  isSuperAdmin: boolean;
}

export function NotificationBellDropdown({
  isSuperAdmin,
}: NotificationBellDropdownProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const { data: unreadData } = useUnreadNotificationCount();
  const { data: listData, isLoading } = useNotificationsList(
    { page: 1, limit: 5 },
    { enabled: open },
  );

  const markAsReadMutation = useMarkNotificationAsRead();
  const markAllReadMutation = useMarkAllNotificationsAsRead();

  const unreadCount = unreadData?.unreadCount ?? 0;
  const recentItems = listData?.items ?? [];
  const notificationsHref = isSuperAdmin
    ? "/super-admin/notifications"
    : "/notifications";

  const handleViewAll = () => {
    setOpen(false);
    router.push(notificationsHref);
  };

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-accent/60"
          aria-label={
            unreadCount > 0
              ? `Notifications (${unreadCount} unread)`
              : "Notifications"
          }
        >
          <Bell className="h-4 w-4" />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-80 sm:w-96 p-0 border-border bg-popover shadow-md"
      >
        <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-border/60 bg-muted/30">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-foreground">
              Notifications
            </span>
            {unreadCount > 0 && (
              <span className="rounded-full bg-primary/15 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                {unreadCount} new
              </span>
            )}
          </div>

          {unreadCount > 0 && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={markAllReadMutation.isPending}
              onClick={() => markAllReadMutation.mutate(undefined)}
              className="h-7 px-2 text-[11px] text-muted-foreground hover:text-foreground gap-1"
            >
              <CheckCheck className="h-3.5 w-3.5" />
              Mark all read
            </Button>
          )}
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-border/50">
          {isLoading ? (
            <div className="p-4 text-center text-xs text-muted-foreground">
              Loading notifications...
            </div>
          ) : recentItems.length === 0 ? (
            <div className="p-6 text-center text-xs text-muted-foreground">
              No notifications yet.
            </div>
          ) : (
            recentItems.map((item) => {
              const style = getNotificationTypeStyle(item.type);
              return (
                <div
                  key={item.id}
                  className={cn(
                    "flex items-start justify-between gap-2.5 px-3.5 py-3 transition-colors",
                    !item.isRead && "bg-primary/5 dark:bg-primary/10",
                  )}
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-1.5">
                      {!item.isRead && (
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      )}
                      <p className="text-xs font-semibold text-foreground truncate">
                        {item.title}
                      </p>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {item.message}
                    </p>
                    <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                      <span>{style.label}</span>
                      <span>•</span>
                      <span>{formatNotificationTimestamp(item.createdAt)}</span>
                    </div>
                  </div>

                  {!item.isRead && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      disabled={markAsReadMutation.isPending}
                      onClick={() => markAsReadMutation.mutate(item.id)}
                      className="h-7 w-7 shrink-0 text-muted-foreground hover:text-foreground"
                      aria-label={`Mark "${item.title}" as read`}
                    >
                      <Check className="h-3.5 w-3.5" />
                    </Button>
                  )}
                </div>
              );
            })
          )}
        </div>

        <DropdownMenuSeparator className="m-0" />
        <div className="p-1.5">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleViewAll}
            className="w-full h-8 text-xs font-medium text-primary hover:text-primary"
          >
            View all notifications
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
