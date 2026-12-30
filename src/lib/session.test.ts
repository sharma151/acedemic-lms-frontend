import { describe, expect, it, beforeEach } from "vitest";
import { useSession } from "./session";

describe("useSession store", () => {
  beforeEach(() => {
    useSession.getState().clearSession();
  });

  it("sets, updates token, initializes, and clears session", () => {
    const user = {
      id: "u1",
      email: "admin@demo.com",
      role: "Institution Admin",
      tenantId: "t1",
    };

    useSession.getState().initialize(user);
    expect(useSession.getState().isInitializing).toBe(false);

    useSession.getState().setSession("token-1", "t1", user);
    expect(useSession.getState().user).toEqual(user);
    expect(useSession.getState().token).toBe("token-1");
    expect(useSession.getState().tenantId).toBe("t1");

    useSession.getState().updateToken("token-2");
    expect(useSession.getState().token).toBe("token-2");

    useSession.getState().clearSession();
    expect(useSession.getState().user).toBeNull();
    expect(useSession.getState().token).toBeNull();
  });
});
