import { NotificationsModule } from "@/features/notifications";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Notifications | Super Admin",
  description: "View and manage your in-app notifications.",
};

export default function SuperAdminNotificationsPage() {
  return <NotificationsModule />;
}
