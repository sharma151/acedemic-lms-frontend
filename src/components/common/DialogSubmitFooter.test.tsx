import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { DialogSubmitFooter } from "./DialogSubmitFooter";

describe("DialogSubmitFooter", () => {
  it("renders submit and cancel labels and invokes onCancel", () => {
    const onCancel = vi.fn();
    render(
      <DialogSubmitFooter
        onCancel={onCancel}
        isPending={false}
        submitLabel="Create Item"
      />,
    );

    const cancelBtn = screen.getByRole("button", { name: "Cancel" });
    const submitBtn = screen.getByRole("button", { name: "Create Item" });

    expect(cancelBtn).toBeEnabled();
    expect(submitBtn).toBeEnabled();

    fireEvent.click(cancelBtn);
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it("disables buttons and displays pendingLabel while submitting", () => {
    render(
      <DialogSubmitFooter
        onCancel={vi.fn()}
        isPending={true}
        submitLabel="Create Item"
        pendingLabel="Creating..."
      />,
    );

    expect(screen.getByRole("button", { name: "Cancel" })).toBeDisabled();
    expect(screen.getByRole("button", { name: /Creating.../i })).toBeDisabled();
  });
});
