import { describe, expect, it } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useDisclosure } from "./use-disclosure";

describe("useDisclosure", () => {
  it("toggles open, close, and toggle state", () => {
    const { result } = renderHook(() => useDisclosure(false));
    expect(result.current.isOpen).toBe(false);

    act(() => result.current.open());
    expect(result.current.isOpen).toBe(true);

    act(() => result.current.close());
    expect(result.current.isOpen).toBe(false);

    act(() => result.current.toggle());
    expect(result.current.isOpen).toBe(true);
  });
});
