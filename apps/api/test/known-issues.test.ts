// Known low-impact issues, parked in the hunt (see the PR's "Not fixed" list).
// Each test asserts the CORRECT behavior and is marked it.fails while the bug
// stands; when someone fixes it, the test passes, it.fails reports it, and the
// marker should be removed.
import { describe, it, expect } from "vitest";
import { setup, registerUser } from "./helpers.js";

describe("known issues (parked lows)", () => {
  it.fails("F35: login ignores email case", async () => {
    const app = await setup();
    const u = await registerUser(app);
    const res = await app.inject({
      method: "POST", url: "/auth/login",
      payload: { email: u.email.toUpperCase(), password: u.password },
    });
    expect(res.statusCode).toBe(200);
  });

  it.fails("F36: a non-numeric minPrice is a 400, not a silent empty list", async () => {
    const app = await setup();
    const res = await app.inject({ method: "GET", url: "/personas?minPrice=abc" });
    expect(res.statusCode).toBe(400);
  });

  it.fails("F38: validation errors send a string message the client can show", async () => {
    const app = await setup();
    const res = await app.inject({
      method: "POST", url: "/auth/register",
      payload: { username: "ab", email: "bad", password: "x" },
    });
    expect(res.statusCode).toBe(400);
    expect(typeof res.json().error).toBe("string");
  });

  it.fails("F45: an absurd cart quantity is rejected", async () => {
    const app = await setup();
    const u = await registerUser(app);
    const res = await app.inject({
      method: "POST", url: "/cart", headers: u.auth,
      payload: { personaId: "p-001", quantity: 1_000_000_000 },
    });
    expect(res.statusCode).toBe(400);
  });

  it.fails("F49: POST /favorites with no body is a 400, not a 500", async () => {
    const app = await setup();
    const u = await registerUser(app);
    const res = await app.inject({ method: "POST", url: "/favorites", headers: u.auth });
    expect(res.statusCode).toBe(400);
  });

  it.fails("F50: a valid token for a user that does not exist is rejected", async () => {
    const app = await setup();
    const token = app.jwt.sign({ id: "user-does-not-exist", email: "ghost@test.dev" });
    const res = await app.inject({
      method: "GET", url: "/cart", headers: { authorization: `Bearer ${token}` },
    });
    expect(res.statusCode).toBe(401);
  });
});
