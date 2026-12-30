import { describe, expect, it } from "vitest";
import {
  isInstitutionAdminRole,
  isSuperAdminRole,
  Role,
} from "./constants";

describe("role helpers", () => {
  it("detects super admin variants", () => {
    expect(isSuperAdminRole(Role.SUPER_ADMIN)).toBe(true);
    expect(isSuperAdminRole("super-admin")).toBe(true);
    expect(isSuperAdminRole("superadmin")).toBe(true);
    expect(isSuperAdminRole(Role.TEACHER)).toBe(false);
    expect(isSuperAdminRole(null)).toBe(false);
  });

  it("detects institution admin variants and excludes super admin", () => {
    expect(isInstitutionAdminRole(Role.INSTITUTION_ADMIN)).toBe(true);
    expect(isInstitutionAdminRole("institution-admin")).toBe(true);
    expect(isInstitutionAdminRole("admin")).toBe(true);
    expect(isInstitutionAdminRole(Role.SUPER_ADMIN)).toBe(false);
    expect(isInstitutionAdminRole(Role.STUDENT)).toBe(false);
    expect(isInstitutionAdminRole(undefined)).toBe(false);
  });
});
