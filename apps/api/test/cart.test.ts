import { describe, it, expect } from "vitest";
import { setup, registerUser } from "./helpers.js";

describe("DELETE /cart/:itemId (F2)", () => {
  it("does not let one user delete another user's cart item", async () => {
    const app = await setup();
    const alice = await registerUser(app);
    const bob = await registerUser(app);
    const added = await app.inject({
      method: "POST", url: "/cart", headers: alice.auth,
      payload: { personaId: "p-001", quantity: 1 },
    });
    const itemId = added.json().items[0].id;

    const res = await app.inject({ method: "DELETE", url: `/cart/${itemId}`, headers: bob.auth });
    expect(res.statusCode).toBe(404);

    const aliceCart = await app.inject({ method: "GET", url: "/cart", headers: alice.auth });
    expect(aliceCart.json().items).toHaveLength(1);
  });
});
