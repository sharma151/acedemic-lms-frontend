import { describe, expect, it, vi } from "vitest";
import { screen, fireEvent } from "@testing-library/react";
import { renderWithProviders } from "@/test/test-utils";
import { DialogSubmitFooter } from "@/components/common/DialogSubmitFooter";

describe("Colocated Component Test Example", () => {
  it("renders accessible buttons and invokes cancel handler", () => {
    const onCancel = vi.fn();

    renderWithProviders(
      <DialogSubmitFooter
        onCancel={onCancel}
        isPending={false}
        submitLabel="Save"
      />,
      { rules: [{ action: "manage", subject: "all" }] },
    );

    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Save" })).toBeEnabled();
  });
});
