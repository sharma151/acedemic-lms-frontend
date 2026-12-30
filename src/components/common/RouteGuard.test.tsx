import { describe, expect, it, beforeEach, vi } from "vitest";
import { screen } from "@testing-library/react";
import { useSession } from "@/lib/session";
import { renderWithProviders } from "@/test/test-utils";
import { mockRouter } from "@/test/setup";
import { RouteGuard } from "./RouteGuard";

let mockPathname = "/students";
vi.mock("next/navigation", async (importOriginal) => {
  const actual = await importOriginal<typeof import("next/navigation")>();
  return {
    ...actual,
    usePathname: () => mockPathname,
    useRouter: () => mockRouter,
  };
});

describe("RouteGuard", () => {
  beforeEach(() => {
    mockRouter.replace.mockClear();
    mockPathname = "/students";
  });

  it("blocks conditional Student rule from /students and redirects to /unauthorized", () => {
    useSession.setState({
      user: { id: "s1", email: "alex@demo.com", role: "Student" },
      isInitializing: false,
    });

    renderWithProviders(
      <RouteGuard>
        <div>Students Directory</div>
      </RouteGuard>,
      {
        rules: [
          {
            action: "read",
            subject: "Student",
            conditions: { userId: "s1" },
          },
        ],
      },
    );

    expect(screen.queryByText("Students Directory")).not.toBeInTheDocument();
    expect(mockRouter.replace).toHaveBeenCalledWith("/unauthorized");
  });

  it("allows Institution Admin (tenant-scoped manage all) to access /students", () => {
    useSession.setState({
      user: { id: "a1", email: "admin@demo.com", role: "Institution Admin" },
      isInitializing: false,
    });

    renderWithProviders(
      <RouteGuard>
        <div>Students Directory</div>
      </RouteGuard>,
      {
        rules: [
          {
            action: "manage",
            subject: "all",
            conditions: { tenantId: "tenant-1" },
          },
        ],
      },
    );

    expect(screen.getByText("Students Directory")).toBeInTheDocument();
    expect(mockRouter.replace).not.toHaveBeenCalled();
  });

  it("allows unrestricted routes such as /notifications", () => {
    mockPathname = "/notifications";
    useSession.setState({
      user: { id: "s1", email: "alex@demo.com", role: "Student" },
      isInitializing: false,
    });

    renderWithProviders(
      <RouteGuard>
        <div>Notifications Page</div>
      </RouteGuard>,
      { rules: [] },
    );

    expect(screen.getByText("Notifications Page")).toBeInTheDocument();
  });
});
