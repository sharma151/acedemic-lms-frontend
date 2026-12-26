export interface NotificationMetadata {
  studentId?: string;
  studentName?: string;
  classId?: string;
  classLabel?: string;
  startDate?: string;
  endDate?: string;
  status?: string;
  [key: string]: unknown;
}

export interface NotificationItem {
  id: string;
  tenantId: string;
  recipientUserId: string;
  type: string;
  title: string;
  message: string;
  entityType?: string | null;
  entityId?: string | null;
  metadata?: NotificationMetadata | null;
  isRead: boolean;
  readAt?: string | null;
  createdAt: string;
}

export interface NotificationsListMetadata {
  totalPage: number;
  totalData: number;
  perPage: number;
  currentPage: number;
  nextPage: number | null;
  previousPage: number | null;
  unreadCount: number;
}

export interface NotificationsListResponse {
  items: NotificationItem[];
  metadata: NotificationsListMetadata;
}

export interface NotificationFilterParams {
  page?: number;
  limit?: number;
  isRead?: boolean;
  type?: string;
}

export interface UnreadCountResponse {
  unreadCount: number;
}

export interface MarkAllReadResponse {
  updatedCount: number;
}
