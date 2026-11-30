import { describe, it, expect, vi, afterEach } from "vitest";
import { api } from "../src/lib/api";

function stubFetch() {
  const fetchMock = vi.fn(async () => new Response("{}", { status: 200 }));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

afterEach(() => vi.unstubAllGlobals());

describe("api client (F11)", () => {
  it("sends no JSON content-type on a bodyless DELETE", async () => {
    const fetchMock = stubFetch();
    await api.delete("/cart/cart-1");
    const init = fetchMock.mock.calls[0][1] as RequestInit;
    expect((init.headers as Record<string, string>)["Content-Type"]).toBeUndefined();
  });

  it("still sends JSON content-type when there is a body", async () => {
    const fetchMock = stubFetch();
    await api.post("/cart", { personaId: "p-001", quantity: 1 });
    const init = fetchMock.mock.calls[0][1] as RequestInit;
    expect((init.headers as Record<string, string>)["Content-Type"]).toBe("application/json");
  });
});
