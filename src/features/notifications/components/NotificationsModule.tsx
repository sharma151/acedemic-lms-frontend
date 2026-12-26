"use client";

import React, { useState } from "react";
import {
  Bell,
  BellOff,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useMarkAllNotificationsAsRead,
  useMarkNotificationAsRead,
  useNotificationsList,
} from "../api/notifications";
import { NotificationCard } from "./NotificationCard";
import {
  NotificationFiltersBar,
  type ReadStatusFilter,
} from "./NotificationFiltersBar";

const PAGE_LIMIT = 20;

export function NotificationsModule() {
  const [page, setPage] = useState(1);
  const [readFilter, setReadFilter] = useState<ReadStatusFilter>("all");
  const [typeFilter, setTypeFilter] = useState<string>("ALL");

  const isReadParam =
    readFilter === "unread" ? false : readFilter === "read" ? true : undefined;

  const { data, isLoading, isFetching } = useNotificationsList({
    page,
    limit: PAGE_LIMIT,
    isRead: isReadParam,
    type: typeFilter === "ALL" ? undefined : typeFilter,
  });

  const markAsReadMutation = useMarkNotificationAsRead();
  const markAllReadMutation = useMarkAllNotificationsAsRead();

  const items = data?.items ?? [];
  const metadata = data?.metadata;
  const unreadCount = metadata?.unreadCount ?? 0;
  const totalPage = metadata?.totalPage ?? 1;
  const totalData = metadata?.totalData ?? 0;

  const handleReadFilterChange = (next: ReadStatusFilter) => {
    setReadFilter(next);
    setPage(1);
  };

  const handleTypeFilterChange = (next: string) => {
    setTypeFilter(next);
    setPage(1);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-bold tracking-tight text-foreground font-heading">
              Notifications
            </h1>
            {unreadCount > 0 && (
              <Badge variant="default" className="font-mono text-xs">
                {unreadCount} unread
              </Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            Stay updated on leave approvals, attendance alerts, and academic activity.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={unreadCount === 0 || markAllReadMutation.isPending}
          onClick={() => markAllReadMutation.mutate(undefined)}
          className="self-start sm:self-auto gap-1.5"
        >
          <CheckCheck className="h-4 w-4" />
          Mark all as read
        </Button>
      </div>

      <Card className="border-border/80 shadow-2xs">
        <CardHeader className="pb-4 border-b border-border/60">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base flex items-center gap-2">
                  <Bell className="h-4 w-4 text-primary" />
                  Activity Feed
                </CardTitle>
                <CardDescription>
                  {totalData} {totalData === 1 ? "notification" : "notifications"} found
                </CardDescription>
              </div>
              {isFetching && !isLoading && (
                <span className="text-xs text-muted-foreground">Updating...</span>
              )}
            </div>

            <NotificationFiltersBar
              readFilter={readFilter}
              onReadFilterChange={handleReadFilterChange}
              typeFilter={typeFilter}
              onTypeFilterChange={handleTypeFilterChange}
              unreadCount={unreadCount}
            />
          </div>
        </CardHeader>

        <CardContent className="pt-5 space-y-3">
          {isLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton key={index} className="h-24 w-full rounded-xl" />
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-14 px-4 text-center">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <BellOff className="h-5 w-5" />
              </div>
              <p className="text-sm font-medium text-foreground">
                No notifications to display
              </p>
              <p className="mt-1 text-xs text-muted-foreground max-w-sm">
                {readFilter === "unread"
                  ? "You are all caught up! No unread notifications right now."
                  : "Notifications for your account will appear here as events occur."}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <NotificationCard
                  key={item.id}
                  notification={item}
                  onMarkAsRead={(id) => markAsReadMutation.mutate(id)}
                  isMarkingRead={
                    markAsReadMutation.isPending &&
                    markAsReadMutation.variables === item.id
                  }
                />
              ))}
            </div>
          )}

          {totalPage > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-border/60">
              <p className="text-xs text-muted-foreground">
                Page {metadata?.currentPage ?? page} of {totalPage}
              </p>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={!metadata?.previousPage}
                  onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                  className="h-8 gap-1 text-xs"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Previous
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={!metadata?.nextPage}
                  onClick={() => setPage((prev) => prev + 1)}
                  className="h-8 gap-1 text-xs"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
