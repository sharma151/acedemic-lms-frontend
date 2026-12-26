import { useQuery } from "@tanstack/react-query";
import { apiClient, unwrapApiResponse } from "@/lib/api-client";
import { QUERY_KEYS } from "@/configs/querykey";
import { useCustomMutation } from "@/hooks/use-custom-mutation";
import { useSession } from "@/lib/session";
import type {
  MarkAllReadResponse,
  NotificationFilterParams,
  NotificationItem,
  NotificationsListMetadata,
  NotificationsListResponse,
  UnreadCountResponse,
} from "../types/notification.types";

const DEFAULT_METADATA: NotificationsListMetadata = {
  totalPage: 1,
  totalData: 0,
  perPage: 20,
  currentPage: 1,
  nextPage: null,
  previousPage: null,
  unreadCount: 0,
};

/**
 * Fetches paginated in-app notifications for the authenticated user.
 */
export async function getNotifications(
  params: NotificationFilterParams = {},
): Promise<NotificationsListResponse> {
  const response = await apiClient.get("/notifications", { params });
  const body = response.data as {
    data?: NotificationItem[];
    metadata?: NotificationsListMetadata;
  };
  return {
    items: Array.isArray(body?.data) ? body.data : [],
    metadata: body?.metadata ?? DEFAULT_METADATA,
  };
}

/**
 * Fetches the unread notification count for the authenticated user.
 */
export async function getUnreadNotificationCount(): Promise<UnreadCountResponse> {
  const response = await apiClient.get("/notifications/unread-count");
  return unwrapApiResponse<UnreadCountResponse>(response);
}

/**
 * Marks a single notification as read.
 */
export async function markNotificationAsRead(
  id: string,
): Promise<NotificationItem> {
  const response = await apiClient.patch(`/notifications/${id}/read`);
  return unwrapApiResponse<NotificationItem>(response);
}

/**
 * Marks all unread notifications for the authenticated user as read.
 */
export async function markAllNotificationsAsRead(): Promise<MarkAllReadResponse> {
  const response = await apiClient.patch("/notifications/read-all");
  return unwrapApiResponse<MarkAllReadResponse>(response);
}

export function useNotificationsList(
  params: NotificationFilterParams = {},
  options?: { enabled?: boolean },
) {
  const token = useSession((state) => state.token);
  const enabled = Boolean(token) && (options?.enabled ?? true);

  return useQuery({
    queryKey: [QUERY_KEYS.NOTIFICATIONS, params],
    queryFn: () => getNotifications(params),
    enabled,
  });
}

export function useUnreadNotificationCount() {
  const token = useSession((state) => state.token);

  return useQuery({
    queryKey: [QUERY_KEYS.NOTIFICATIONS_UNREAD_COUNT],
    queryFn: getUnreadNotificationCount,
    enabled: Boolean(token),
    refetchInterval: 60_000,
  });
}

export function useMarkNotificationAsRead() {
  return useCustomMutation<string, NotificationItem>({
    service: markNotificationAsRead,
    queryKey: [[QUERY_KEYS.NOTIFICATIONS], [QUERY_KEYS.NOTIFICATIONS_UNREAD_COUNT]],
    showSuccessNotification: false,
  });
}

export function useMarkAllNotificationsAsRead() {
  return useCustomMutation<void, MarkAllReadResponse>({
    service: markAllNotificationsAsRead,
    queryKey: [[QUERY_KEYS.NOTIFICATIONS], [QUERY_KEYS.NOTIFICATIONS_UNREAD_COUNT]],
    successMessage: "All notifications marked as read",
  });
}
