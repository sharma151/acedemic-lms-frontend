import { describe, expect, it } from "vitest";
import { formatLeaveTypeLabel } from "./leave-format";

describe("formatLeaveTypeLabel", () => {
  it("extracts string or object leave type labels with fallback", () => {
    expect(formatLeaveTypeLabel("Sick")).toBe("Sick");
    expect(formatLeaveTypeLabel({ type: "Medical" })).toBe("Medical");
    expect(formatLeaveTypeLabel({ name: "Casual" })).toBe("Casual");
    expect(formatLeaveTypeLabel({ title: "Emergency" })).toBe("Emergency");
    expect(formatLeaveTypeLabel(null, "General")).toBe("General");
    expect(formatLeaveTypeLabel("")).toBe("Leave");
  });
});
