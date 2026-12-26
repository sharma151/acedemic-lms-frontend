import { NotificationsModule } from "@/features/notifications";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Notifications | Academic LMS",
  description: "View and manage your in-app notifications.",
};

export default function NotificationsPage() {
  return <NotificationsModule />;
}
