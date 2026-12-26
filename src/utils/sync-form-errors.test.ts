import { describe, expect, it, vi } from "vitest";
import type { AxiosError } from "axios";
import type { FieldValues, UseFormReturn } from "react-hook-form";
import { syncFormErrors } from "./sync-form-errors";

describe("syncFormErrors", () => {
  it("sets form errors for 422 validation responses", () => {
    const setError = vi.fn();
    const form = { setError } as unknown as UseFormReturn<FieldValues>;
    const err = {
      response: {
        status: 422,
        data: {
          errors: {
            email: ["Email already exists"],
            name: "Name is required",
          },
        },
      },
    } as unknown as AxiosError;

    syncFormErrors(form, err);

    expect(setError).toHaveBeenCalledWith("email", {
      type: "server",
      message: "Email already exists",
    });
    expect(setError).toHaveBeenCalledWith("name", {
      type: "server",
      message: "Name is required",
    });
  });

  it("does nothing for non-422 errors", () => {
    const setError = vi.fn();
    const form = { setError } as unknown as UseFormReturn<FieldValues>;
    const err = {
      response: { status: 500, data: { message: "Server error" } },
    } as unknown as AxiosError;

    syncFormErrors(form, err);
    expect(setError).not.toHaveBeenCalled();
  });
});
