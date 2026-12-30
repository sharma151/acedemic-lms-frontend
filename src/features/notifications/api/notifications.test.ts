import { describe, expect, it, vi, beforeEach } from "vitest";
import { apiClient } from "@/lib/api-client";
import {
  getNotifications,
  getUnreadNotificationCount,
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from "./notifications";

vi.mock("@/lib/api-client", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/api-client")>();
  return {
    ...actual,
    apiClient: {
      get: vi.fn(),
      patch: vi.fn(),
    },
  };
});

describe("notifications api", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("fetches paginated notifications with metadata", async () => {
    vi.mocked(apiClient.get).mockResolvedValueOnce({
      data: {
        data: [{ id: "n1", title: "Leave Approved" }],
        metadata: {
          totalPage: 1,
          totalData: 1,
          perPage: 20,
          currentPage: 1,
          nextPage: null,
          previousPage: null,
          unreadCount: 1,
        },
      },
    });

    const result = await getNotifications({ page: 1, limit: 20, isRead: false });
    expect(apiClient.get).toHaveBeenCalledWith("/notifications", {
      params: { page: 1, limit: 20, isRead: false },
    });
    expect(result.items).toHaveLength(1);
    expect(result.metadata.unreadCount).toBe(1);
  });

  it("fetches unread notification count", async () => {
    vi.mocked(apiClient.get).mockResolvedValueOnce({
      data: { data: { unreadCount: 3 } },
    });

    const result = await getUnreadNotificationCount();
    expect(result).toEqual({ unreadCount: 3 });
  });

  it("marks single and all notifications as read", async () => {
    vi.mocked(apiClient.patch).mockResolvedValueOnce({
      data: { data: { id: "n1", isRead: true } },
    });
    const single = await markNotificationAsRead("n1");
    expect(apiClient.patch).toHaveBeenCalledWith("/notifications/n1/read");
    expect(single.isRead).toBe(true);

    vi.mocked(apiClient.patch).mockResolvedValueOnce({
      data: { data: { updatedCount: 3 } },
    });
    const all = await markAllNotificationsAsRead();
    expect(apiClient.patch).toHaveBeenCalledWith("/notifications/read-all");
    expect(all.updatedCount).toBe(3);
  });
});
