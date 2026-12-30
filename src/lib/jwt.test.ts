import { describe, expect, it } from "vitest";
import { parseJwt } from "./jwt";

function encodeBase64Url(obj: unknown): string {
  const json = JSON.stringify(obj);
  return btoa(json).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

describe("parseJwt", () => {
  it("decodes a valid JWT payload", () => {
    const payload = {
      jti: "jti-1",
      sub: "user-1",
      email: "user@demo.com",
      role: "Teacher",
      roleId: "role-1",
      tenantId: "tenant-1",
      iat: 1700000000,
      exp: 1800000000,
    };
    const token = `${encodeBase64Url({ alg: "HS256" })}.${encodeBase64Url(payload)}.sig`;

    expect(parseJwt(token)).toEqual(payload);
  });

  it("returns null for malformed tokens", () => {
    expect(parseJwt("not-a-jwt")).toBeNull();
    expect(parseJwt("a.!!!.c")).toBeNull();
  });
});
