import { describe, expect, it } from "vitest";
import {
  auditLogItemSchema,
  auditLogQueryParamsSchema,
} from "./index";

describe("audit-logs schemas", () => {
  it("validates auditLogQueryParamsSchema defaults", () => {
    const parsed = auditLogQueryParamsSchema.parse({});
    expect(parsed.page).toBe(1);
    expect(parsed.limit).toBe(20);
  });

  it("validates auditLogItemSchema", () => {
    const valid = auditLogItemSchema.safeParse({
      id: "log-1",
      tenantId: "t1",
      userId: "u1",
      actorName: "Principal",
      actorEmail: "admin@demo.com",
      actorRole: "Institution Admin",
      action: "CREATE",
      entity: "User",
      entityId: "u2",
      description: "Created user",
      details: { path: "/users", method: "POST", oldValue: null, newValue: {} },
      ipAddress: "127.0.0.1",
      userAgent: "Mozilla",
      status: "SUCCESS",
      statusCode: 201,
      executionDurationMs: 12,
      createdAt: "2026-12-26T00:00:00.000Z",
    });
    expect(valid.success).toBe(true);
  });
});
