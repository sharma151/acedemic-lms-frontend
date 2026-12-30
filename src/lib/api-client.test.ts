import { describe, expect, it } from "vitest";
import { unwrapApiResponse } from "./api-client";

describe("api-client", () => {
  it("unwraps nested data property from standard API envelope", () => {
    const res = {
      data: {
        success: true,
        statusCode: 200,
        message: "OK",
        data: { id: "123", name: "Test" },
      },
    };

    expect(unwrapApiResponse<{ id: string; name: string }>(res)).toEqual({
      id: "123",
      name: "Test",
    });
  });

  it("returns raw body when data wrapper is absent", () => {
    const res = { data: { id: "raw" } };
    expect(unwrapApiResponse<{ id: string }>(res)).toEqual({ id: "raw" });
  });
});
