import {
  LayoutDashboard,
  Users,
  ShieldAlert,
  Settings,
  Building2,
  CreditCard,
  GraduationCap,
  Calendar,
  CalendarCheck,
  ClipboardList,
  Bell,
} from "lucide-react";
import { SidebarNavItem } from "./Sidebar";

export const tenantNavigation: SidebarNavItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    section: "Overview",
  },
  {
    title: "Notifications",
    href: "/notifications",
    icon: Bell,
    section: "Overview",
  },
  {
    title: "Institution",
    href: "/dashboard/institution",
    icon: Building2,
    section: "Overview",
    requiredAbility: { action: "manage", subject: "all" },
  },
  {
    title: "Academics",
    href: "/academics",
    icon: GraduationCap,
    section: "Management",
    requiredAbility: { action: "read", subject: "AcademicYear" },
  },
  {
    title: "Attendance",
    href: "/attendance",
    icon: CalendarCheck,
    section: "Management",
    requiredAbility: { action: "read", subject: "Attendance" },
  },
  {
    title: "Students",
    href: "/students",
    icon: Users,
    section: "Management",
    requiredAbility: {
      action: "read",
      subject: "Student",
      unconditionalOnly: true,
    },
  },
  {
    title: "Roles",
    href: "/roles",
    icon: ShieldAlert,
    section: "Management",
    requiredAbility: { action: "manage", subject: "Role" },
  },
  {
    title: "Timetable",
    href: "/timetable",
    icon: Calendar,
    section: "Management",
    requiredAbility: { action: "read", subject: "Timetable" },
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
    section: "Configuration",
    requiredAbility: { action: "manage", subject: "all" },
  },
  {
    title: "Timetable Config",
    href: "/timetable-configurations",
    icon: Calendar,
    section: "Configuration",
    requiredAbility: [
      { action: "create", subject: "TimetableConfiguration" },
      { action: "update", subject: "TimetableConfiguration" },
      { action: "delete", subject: "TimetableConfiguration" },
    ],
  },
  {
    title: "Audit Logs",
    href: "/audit-logs",
    icon: ClipboardList,
    section: "Configuration",
    requiredAbility: { action: "read", subject: "AuditLog" },
  },
];

export const adminNavigation: SidebarNavItem[] = [
  {
    title: "Dashboard",
    href: "/super-admin/dashboard",
    icon: LayoutDashboard,
    section: "Platform Management",
  },
  {
    title: "Notifications",
    href: "/super-admin/notifications",
    icon: Bell,
    section: "Platform Management",
  },
  {
    title: "Tenants",
    href: "/super-admin/tenants",
    icon: Building2,
    section: "Management",
  },
  {
    title: "Academics",
    href: "/super-admin/academics",
    icon: GraduationCap,
    section: "Platform Management",
  },
  {
    title: "Attendance",
    href: "/super-admin/attendance",
    icon: CalendarCheck,
    section: "Platform Management",
  },
  {
    title: "Students",
    href: "/super-admin/students",
    icon: Users,
    section: "Platform Management",
  },
  {
    title: "Global Settings",
    href: "/super-admin/settings",
    icon: Settings,
    section: "Configuration",
  },
  {
    title: "Subscription Plans",
    href: "/super-admin/plans",
    icon: CreditCard,
    section: "Platform Management",
  },
  {
    title: "Timetable",
    href: "/super-admin/timetable-configurations",
    icon: Calendar,
    section: "Configuration",
  },
  {
    title: "Audit Logs",
    href: "/super-admin/audit-logs",
    icon: ClipboardList,
    section: "Configuration",
  },
];
