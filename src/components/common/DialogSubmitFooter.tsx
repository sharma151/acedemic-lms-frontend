"use client";

import React from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DialogSubmitFooterProps {
  onCancel: () => void;
  isPending: boolean;
  submitLabel: string;
  pendingLabel?: string;
  cancelLabel?: string;
  disabled?: boolean;
}

/**
 * Shared Cancel + Submit footer for modal forms.
 */
export function DialogSubmitFooter({
  onCancel,
  isPending,
  submitLabel,
  pendingLabel = "Saving...",
  cancelLabel = "Cancel",
  disabled = false,
}: DialogSubmitFooterProps) {
  return (
    <div className="flex justify-end gap-2 pt-4">
      <Button
        type="button"
        variant="outline"
        onClick={onCancel}
        disabled={isPending}
      >
        {cancelLabel}
      </Button>
      <Button type="submit" disabled={isPending || disabled}>
        {isPending ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            {pendingLabel}
          </>
        ) : (
          submitLabel
        )}
      </Button>
    </div>
  );
}
