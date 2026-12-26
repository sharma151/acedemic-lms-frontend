import { describe, expect, it, vi, beforeEach } from "vitest";
import { screen, fireEvent } from "@testing-library/react";
import { renderWithProviders } from "@/test/test-utils";
import { NotificationsModule } from "./NotificationsModule";
import * as notificationsApi from "../api/notifications";

vi.mock("../api/notifications", () => ({
  useNotificationsList: vi.fn(),
  useMarkNotificationAsRead: vi.fn(),
  useMarkAllNotificationsAsRead: vi.fn(),
  useUnreadNotificationCount: vi.fn(),
}));

describe("NotificationsModule", () => {
  const markSingleMutate = vi.fn();
  const markAllMutate = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(notificationsApi.useMarkNotificationAsRead).mockReturnValue({
      mutate: markSingleMutate,
      isPending: false,
      variables: undefined,
    } as unknown as ReturnType<typeof notificationsApi.useMarkNotificationAsRead>);

    vi.mocked(notificationsApi.useMarkAllNotificationsAsRead).mockReturnValue({
      mutate: markAllMutate,
      isPending: false,
    } as unknown as ReturnType<typeof notificationsApi.useMarkAllNotificationsAsRead>);
  });

  it("renders notification items, pagination, and allows marking one or all as read", () => {
    vi.mocked(notificationsApi.useNotificationsList).mockReturnValue({
      isLoading: false,
      isFetching: true,
      data: {
        items: [
          {
            id: "n1",
            tenantId: "t1",
            recipientUserId: "u1",
            type: "STUDENT_LEAVE_APPROVED",
            title: "Student on Approved Leave: Alex Turner",
            message: "Alex Turner applied for Sick leave.",
            metadata: {
              classLabel: "10 - Section A",
              startDate: "2026-12-22",
              endDate: "2026-12-23",
            },
            isRead: false,
            readAt: null,
            createdAt: "2026-12-22T10:00:00.000Z",
          },
          {
            id: "n2",
            tenantId: "t1",
            recipientUserId: "u1",
            type: "STUDENT_LEAVE_REJECTED",
            title: "Leave Rejected",
            message: "Leave rejected.",
            metadata: { startDate: "2026-12-20", endDate: "2026-12-20" },
            isRead: true,
            readAt: "2026-12-20T12:00:00.000Z",
            createdAt: "2026-12-20T10:00:00.000Z",
          },
        ],
        metadata: {
          totalPage: 2,
          totalData: 2,
          perPage: 20,
          currentPage: 1,
          nextPage: 2,
          previousPage: null,
          unreadCount: 1,
        },
      },
    } as unknown as ReturnType<typeof notificationsApi.useNotificationsList>);

    renderWithProviders(<NotificationsModule />);

    expect(
      screen.getByText("Student on Approved Leave: Alex Turner"),
    ).toBeInTheDocument();
    expect(screen.getByText("10 - Section A")).toBeInTheDocument();
    expect(screen.getByText("Updating...")).toBeInTheDocument();
    expect(screen.getByText("Page 1 of 2")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Mark all as read/i }));
    expect(markAllMutate).toHaveBeenCalledTimes(1);

    fireEvent.click(
      screen.getByRole("button", {
        name: /Mark notification "Student on Approved Leave: Alex Turner" as read/i,
      }),
    );
    expect(markSingleMutate).toHaveBeenCalledWith("n1");

    fireEvent.click(screen.getByRole("button", { name: /Next/i }));
    fireEvent.click(screen.getByRole("tab", { name: /Unread/i }));
  });

  it("renders loading skeletons and empty state", () => {
    vi.mocked(notificationsApi.useNotificationsList).mockReturnValue({
      isLoading: true,
      isFetching: false,
      data: undefined,
    } as unknown as ReturnType<typeof notificationsApi.useNotificationsList>);

    const { rerender } = renderWithProviders(<NotificationsModule />);
    expect(screen.getByText("0 notifications found")).toBeInTheDocument();

    vi.mocked(notificationsApi.useNotificationsList).mockReturnValue({
      isLoading: false,
      isFetching: false,
      data: {
        items: [],
        metadata: {
          totalPage: 1,
          totalData: 0,
          perPage: 20,
          currentPage: 1,
          nextPage: null,
          previousPage: null,
          unreadCount: 0,
        },
      },
    } as unknown as ReturnType<typeof notificationsApi.useNotificationsList>);

    rerender(<NotificationsModule />);
    expect(screen.getByText("No notifications to display")).toBeInTheDocument();
  });
});
