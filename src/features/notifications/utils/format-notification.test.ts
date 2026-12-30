import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import {
  formatNotificationTimestamp,
  getNotificationTypeStyle,
} from "./format-notification";

describe("format-notification", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-26T12:00:00.000Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("returns styled metadata for known and unknown types", () => {
    expect(getNotificationTypeStyle("STUDENT_LEAVE_APPROVED").label).toBe(
      "Leave Approved",
    );
    expect(getNotificationTypeStyle("STUDENT_LEAVE_REJECTED").iconTone).toBe(
      "destructive",
    );
    expect(getNotificationTypeStyle("CUSTOM_ALERT_EVENT").label).toBe(
      "Custom Alert Event",
    );
  });

  it("formats recent and older timestamps cleanly", () => {
    expect(formatNotificationTimestamp("2026-12-26T11:59:30.000Z")).toBe(
      "Just now",
    );
    expect(formatNotificationTimestamp("2026-12-26T11:45:00.000Z")).toBe(
      "15m ago",
    );
    expect(formatNotificationTimestamp("2026-12-26T09:00:00.000Z")).toBe(
      "3h ago",
    );
    expect(formatNotificationTimestamp("invalid-date")).toBe("invalid-date");
  });
});
