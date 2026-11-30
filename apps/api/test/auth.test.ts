import { describe, it, expect } from "vitest";
import { setup, registerUser } from "./helpers.js";

describe("authenticate preHandler (F9)", () => {
  it("lets a valid token reach /cart", async () => {
    const app = await setup();
    const { auth } = await registerUser(app);
    const res = await app.inject({ method: "GET", url: "/cart", headers: auth });
    expect(res.statusCode).toBe(200);
  });

  it("rejects a request with no token with 401", async () => {
    const app = await setup();
    const res = await app.inject({ method: "GET", url: "/cart" });
    expect(res.statusCode).toBe(401);
  });
});

describe("POST /auth/login (F12)", () => {
  it("returns the user's username, matching AuthResponse", async () => {
    const app = await setup();
    const u = await registerUser(app);
    const res = await app.inject({
      method: "POST", url: "/auth/login",
      payload: { email: u.email, password: u.password },
    });
    expect(res.statusCode).toBe(200);
    expect(res.json().user).toEqual({ id: u.user.id, username: u.username, email: u.email });
  });
});
