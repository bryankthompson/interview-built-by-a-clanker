import { describe, it, expect } from "vitest";
import { setup, registerUser } from "./helpers.js";

describe("POST /checkout (F1)", () => {
  it("empties the cart so the same items cannot be ordered twice", async () => {
    const app = await setup();
    const u = await registerUser(app);
    await app.inject({
      method: "POST", url: "/cart", headers: u.auth,
      payload: { personaId: "p-001", quantity: 2 },
    });

    const first = await app.inject({
      method: "POST", url: "/checkout", headers: u.auth,
      payload: { name: "Ann", email: "ann@test.dev" },
    });
    expect(first.statusCode).toBe(201);

    const cart = await app.inject({ method: "GET", url: "/cart", headers: u.auth });
    expect(cart.json().items).toHaveLength(0);

    const second = await app.inject({
      method: "POST", url: "/checkout", headers: u.auth,
      payload: { name: "Ann", email: "ann@test.dev" },
    });
    expect(second.statusCode).toBe(400);
  });
});
