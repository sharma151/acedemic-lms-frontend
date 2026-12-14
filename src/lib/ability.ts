import { createMongoAbility, MongoAbility, RawRuleOf } from "@casl/ability";

export type AppAction =
  | "manage"
  | "create"
  | "read"
  | "update"
  | "delete"
  | string;

export type AppSubject =
  | "all"
  | "User"
  | "Tenant"
  | "Role"
  | "Class"
  | "Subject"
  | "AcademicYear"
  | "Student"
  | "Teacher"
  | "Timetable"
  | "TimetableConfiguration"
  | "Attendance"
  | "AuditLog"
  | "Dashboard"
  | "Fee"
  | string;

export type AppAbility = MongoAbility<[AppAction, AppSubject]>;
export type CaslRule = RawRuleOf<AppAbility>;

export function createAppAbility(rules: CaslRule[] = []): AppAbility {
  return createMongoAbility<AppAbility>(rules);
}
