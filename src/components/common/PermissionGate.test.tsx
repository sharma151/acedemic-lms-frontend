import { describe, expect, it, beforeEach } from "vitest";
import { screen } from "@testing-library/react";
import { useSession } from "@/lib/session";
import { renderWithProviders } from "@/test/test-utils";
import { PermissionGate } from "./PermissionGate";

describe("PermissionGate", () => {
  beforeEach(() => {
    useSession.setState({
      user: {
        id: "u1",
        email: "teacher@demo.com",
        role: "Teacher",
      },
      isInitializing: false,
    });
  });

  it("renders children when user has required action and subject", () => {
    renderWithProviders(
      <PermissionGate action="read" subject="Attendance">
        <span>Allowed Content</span>
      </PermissionGate>,
      { rules: [{ action: "read", subject: "Attendance" }] },
    );

    expect(screen.getByText("Allowed Content")).toBeInTheDocument();
  });

  it("renders fallback when user lacks permission", () => {
    renderWithProviders(
      <PermissionGate
        action="delete"
        subject="Student"
        fallback={<span>Denied</span>}
      >
        <span>Allowed Content</span>
      </PermissionGate>,
      { rules: [{ action: "read", subject: "Attendance" }] },
    );

    expect(screen.queryByText("Allowed Content")).not.toBeInTheDocument();
    expect(screen.getByText("Denied")).toBeInTheDocument();
  });

  it("supports permission string, permissions array with requireAll, and open gate", () => {
    const { rerender } = renderWithProviders(
      <PermissionGate permission="read:Attendance">
        <span>Single Perm</span>
      </PermissionGate>,
      { rules: [{ action: "read", subject: "Attendance" }] },
    );
    expect(screen.getByText("Single Perm")).toBeInTheDocument();

    rerender(
      <PermissionGate permissions={["read:Attendance", "create:Attendance"]} requireAll>
        <span>All Perms</span>
      </PermissionGate>,
    );
    expect(screen.queryByText("All Perms")).not.toBeInTheDocument();

    rerender(
      <PermissionGate permissions={["read:Attendance", "create:Attendance"]}>
        <span>Any Perm</span>
      </PermissionGate>,
    );
    expect(screen.getByText("Any Perm")).toBeInTheDocument();

    rerender(
      <PermissionGate>
        <span>Open Gate</span>
      </PermissionGate>,
    );
    expect(screen.getByText("Open Gate")).toBeInTheDocument();
  });
});
