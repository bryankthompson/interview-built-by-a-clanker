import { describe, it, expect, vi, afterEach } from "vitest";
import { render, act } from "@testing-library/react";
import { AuthProvider, useAuth } from "../src/lib/auth";

afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
});

describe("logout (F17)", () => {
  it("removes the stored token so a reload stays signed out", async () => {
    const user = { id: "user-1", username: "ann", email: "ann@test.dev" };
    vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify(user), { status: 200 })));
    let auth!: ReturnType<typeof useAuth>;
    function Probe() {
      auth = useAuth();
      return null;
    }
    render(<AuthProvider><Probe /></AuthProvider>);

    await act(async () => auth.login({ token: "tok-123", user }));
    expect(localStorage.getItem("auth_token")).toBe("tok-123");

    await act(async () => auth.logout());
    expect(auth.user).toBeNull();
    expect(localStorage.getItem("auth_token")).toBeNull();
  });
});
