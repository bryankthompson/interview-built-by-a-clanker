import { describe, it, expect } from "vitest";
import { setup } from "./helpers.js";

describe("CORS preflight (F4)", () => {
  it("allows DELETE from the web origin", async () => {
    const app = await setup();
    const res = await app.inject({
      method: "OPTIONS", url: "/cart/cart-1",
      headers: {
        origin: "http://localhost:5173",
        "access-control-request-method": "DELETE",
      },
    });
    expect(res.headers["access-control-allow-methods"]).toContain("DELETE");
  });
});
