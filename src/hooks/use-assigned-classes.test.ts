import { describe, expect, it, beforeEach } from "vitest";
import { renderHook } from "@testing-library/react";
import { useSession } from "@/lib/session";
import { useAssignedClasses } from "./use-assigned-classes";

describe("useAssignedClasses", () => {
  beforeEach(() => {
    useSession.setState({ user: null, token: null, tenantId: null, isInitializing: false });
  });

  it("returns assignedClasses array when present on user", () => {
    useSession.setState({
      user: {
        id: "t1",
        email: "teacher@demo.com",
        role: "Teacher",
        assignedClasses: [
          { id: "c1", name: "10", section: "A", academicYearId: "ay-1" },
          { id: "c2", name: "9", section: "B", academicYearId: "ay-1" },
        ],
      },
    });

    const { result } = renderHook(() => useAssignedClasses());
    expect(result.current).toHaveLength(2);
    expect(result.current[0].id).toBe("c1");
  });

  it("falls back to single assignedClass wrapped in an array", () => {
    useSession.setState({
      user: {
        id: "s1",
        email: "student@demo.com",
        role: "Student",
        assignedClass: {
          id: "c1",
          name: "10",
          section: "A",
          academicYearId: "ay-1",
          rollNumber: 1,
        },
      },
    });

    const { result } = renderHook(() => useAssignedClasses());
    expect(result.current).toHaveLength(1);
    expect(result.current[0].id).toBe("c1");
  });

  it("returns empty array when no class is assigned", () => {
    const { result } = renderHook(() => useAssignedClasses());
    expect(result.current).toEqual([]);
  });
});
