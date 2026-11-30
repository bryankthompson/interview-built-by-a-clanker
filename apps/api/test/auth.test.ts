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
