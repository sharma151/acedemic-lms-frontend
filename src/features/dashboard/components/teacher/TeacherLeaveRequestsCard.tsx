"use client";

import React, { useState } from "react";
import { Check, X, FileText, Loader2 } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import {
  useTeacherLeaveRequests,
  useReviewTeacherLeave,
} from "../../api/teacher-dashboard";
import type { TeacherLeaveRequestItem } from "../../types";

interface TeacherLeaveRequestsCardProps {
  classNameFilter?: string;
  sectionFilter?: string;
}

export function TeacherLeaveRequestsCard({
  classNameFilter,
  sectionFilter,
}: TeacherLeaveRequestsCardProps) {
  const [statusFilter, setStatusFilter] = useState<
    "PENDING" | "APPROVED" | "REJECTED" | "ALL"
  >("PENDING");
  const [reviewTarget, setReviewTarget] = useState<{
    item: TeacherLeaveRequestItem;
    action: "APPROVED" | "REJECTED";
  } | null>(null);
  const [reviewNote, setReviewNote] = useState("");

  const { data: leaveRequests = [], isLoading } = useTeacherLeaveRequests({
    status: statusFilter,
    className: classNameFilter,
    section: sectionFilter,
  });

  const reviewMutation = useReviewTeacherLeave();

  const handleConfirmReview = () => {
    if (!reviewTarget) return;
    reviewMutation.mutate(
      {
        id: reviewTarget.item.id,
        status: reviewTarget.action,
        reviewNote: reviewNote.trim() || undefined,
      },
      {
        onSuccess: () => {
          setReviewTarget(null);
          setReviewNote("");
        },
      },
    );
  };

  return (
    <Card className="border-border/80 shadow-2xs flex flex-col h-full">
      <CardHeader className="pb-3 flex flex-row items-start justify-between gap-3 space-y-0">
        <div>
          <CardTitle className="text-base flex items-center gap-2">
            <FileText className="h-4 w-4 text-primary" />
            Student Leave Requests
          </CardTitle>
          <CardDescription>
            Review leave applications for your assigned classes
          </CardDescription>
        </div>

        <Select
          value={statusFilter}
          onValueChange={(v) =>
            setStatusFilter(v as "PENDING" | "APPROVED" | "REJECTED" | "ALL")
          }
        >
          <SelectTrigger className="w-32 h-8 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="PENDING">Pending</SelectItem>
            <SelectItem value="APPROVED">Approved</SelectItem>
            <SelectItem value="REJECTED">Rejected</SelectItem>
            <SelectItem value="ALL">All</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>

      <CardContent>
        {isLoading ? (
          <div className="py-8 flex justify-center">
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
          </div>
        ) : leaveRequests.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border p-6 text-center text-xs text-muted-foreground">
            No {statusFilter === "ALL" ? "" : statusFilter.toLowerCase()} leave
            requests found.
          </div>
        ) : (
          <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
            {leaveRequests.map((req) => (
              <div
                key={req.id}
                className="rounded-lg border border-border/70 bg-muted/20 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-foreground">
                      {req.student.name}
                    </span>
                    <Badge variant="outline" className="text-[10px] h-4 px-1.5">
                      {req.class.label ||
                        `${req.class.name}${req.class.section ? ` - ${req.class.section}` : ""}`}
                    </Badge>
                    <Badge variant="secondary" className="text-[10px] h-4 px-1.5">
                      {req.type}
                    </Badge>
                    <Badge
                      variant="outline"
                      className={
                        req.status === "APPROVED"
                          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-[10px]"
                          : req.status === "REJECTED"
                          ? "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-400 text-[10px]"
                          : "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400 text-[10px]"
                      }
                    >
                      {req.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {req.startDate} to {req.endDate} · {req.reason}
                  </p>
                </div>

                {req.status === "PENDING" && (
                  <div className="flex items-center gap-2 shrink-0">
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-7 text-xs border-emerald-500/40 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/10"
                      onClick={() =>
                        setReviewTarget({ item: req, action: "APPROVED" })
                      }
                    >
                      <Check className="h-3.5 w-3.5 mr-1" />
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-7 text-xs border-rose-500/40 text-rose-700 dark:text-rose-400 hover:bg-rose-500/10"
                      onClick={() =>
                        setReviewTarget({ item: req, action: "REJECTED" })
                      }
                    >
                      <X className="h-3.5 w-3.5 mr-1" />
                      Reject
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>

      <Dialog
        open={!!reviewTarget}
        onOpenChange={(open) => {
          if (!open) {
            setReviewTarget(null);
            setReviewNote("");
          }
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {reviewTarget?.action === "APPROVED"
                ? "Approve Leave Request"
                : "Reject Leave Request"}
            </DialogTitle>
            <DialogDescription>
              {reviewTarget?.item.student.name} ({reviewTarget?.item.startDate} to{" "}
              {reviewTarget?.item.endDate})
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-2 py-2">
            <label
              htmlFor="teacher-review-note"
              className="text-xs font-medium text-foreground"
            >
              Review Note (Optional)
            </label>
            <Textarea
              id="teacher-review-note"
              placeholder="Add an optional note for the student..."
              value={reviewNote}
              onChange={(e) => setReviewNote(e.target.value)}
              className="resize-none"
            />
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setReviewTarget(null)}
              disabled={reviewMutation.isPending}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant={
                reviewTarget?.action === "REJECTED" ? "destructive" : "default"
              }
              onClick={handleConfirmReview}
              disabled={reviewMutation.isPending}
            >
              {reviewMutation.isPending && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Confirm{" "}
              {reviewTarget?.action === "APPROVED" ? "Approval" : "Rejection"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
