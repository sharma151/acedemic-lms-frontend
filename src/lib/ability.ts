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

export interface RequiredAbility {
  action: string;
  subject: string;
  /** When true, rules with `conditions` (e.g. own-record only) do not grant access */
  unconditionalOnly?: boolean;
}

export function createAppAbility(rules: CaslRule[] = []): AppAbility {
  return createMongoAbility<AppAbility>(rules);
}

export function canAccessAbility(
  ability: AppAbility,
  req: RequiredAbility | RequiredAbility[],
): boolean {
  const checkOne = (r: RequiredAbility) => {
    if (!ability.can(r.action, r.subject)) return false;
    if (r.unconditionalOnly) {
      const rule = ability.relevantRuleFor(r.action, r.subject);
      if (rule?.conditions) return false;
    }
    return true;
  };
  return Array.isArray(req) ? req.some(checkOne) : checkOne(req);
}
