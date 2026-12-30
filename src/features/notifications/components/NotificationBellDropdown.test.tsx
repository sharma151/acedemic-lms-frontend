import { describe, expect, it, vi, beforeEach } from "vitest";
import { screen, fireEvent } from "@testing-library/react";
import { renderWithProviders } from "@/test/test-utils";
import { mockRouter } from "@/test/setup";
import { NotificationBellDropdown } from "./NotificationBellDropdown";
import * as notificationsApi from "../api/notifications";

vi.mock("../api/notifications", () => ({
  useNotificationsList: vi.fn(),
  useUnreadNotificationCount: vi.fn(),
  useMarkNotificationAsRead: vi.fn(),
  useMarkAllNotificationsAsRead: vi.fn(),
}));

describe("NotificationBellDropdown", () => {
  const markSingle = vi.fn();
  const markAll = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(notificationsApi.useUnreadNotificationCount).mockReturnValue({
      data: { unreadCount: 4 },
    } as unknown as ReturnType<typeof notificationsApi.useUnreadNotificationCount>);
    vi.mocked(notificationsApi.useNotificationsList).mockReturnValue({
      data: {
        items: [
          {
            id: "n1",
            tenantId: "t1",
            recipientUserId: "u1",
            type: "STUDENT_LEAVE_APPROVED",
            title: "Leave Approved",
            message: "Approved for Alex",
            isRead: false,
            createdAt: "2026-12-26T10:00:00.000Z",
          },
        ],
        metadata: {},
      },
      isLoading: false,
    } as unknown as ReturnType<typeof notificationsApi.useNotificationsList>);
    vi.mocked(notificationsApi.useMarkNotificationAsRead).mockReturnValue({
      mutate: markSingle,
      isPending: false,
    } as unknown as ReturnType<typeof notificationsApi.useMarkNotificationAsRead>);
    vi.mocked(notificationsApi.useMarkAllNotificationsAsRead).mockReturnValue({
      mutate: markAll,
      isPending: false,
    } as unknown as ReturnType<typeof notificationsApi.useMarkAllNotificationsAsRead>);
  });

  it("displays unread badge count and opens dropdown actions", () => {
    renderWithProviders(<NotificationBellDropdown isSuperAdmin={false} />);

    const trigger = screen.getByRole("button", {
      name: "Notifications (4 unread)",
    });
    expect(trigger).toBeInTheDocument();
    expect(screen.getByText("4")).toBeInTheDocument();

    fireEvent.pointerDown(trigger, { button: 0, ctrlKey: false });
    fireEvent.click(trigger);

    expect(screen.getByText("Approved for Alex")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Mark all read/i }));
    expect(markAll).toHaveBeenCalledTimes(1);

    fireEvent.click(
      screen.getByRole("button", { name: /Mark "Leave Approved" as read/i }),
    );
    expect(markSingle).toHaveBeenCalledWith("n1");

    fireEvent.click(
      screen.getByRole("button", { name: /View all notifications/i }),
    );
    expect(mockRouter.push).toHaveBeenCalledWith("/notifications");
  });
});
