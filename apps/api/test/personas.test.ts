import { describe, it, expect } from "vitest";
import { setup } from "./helpers.js";

describe("GET /personas price filters (F3)", () => {
  it("minPrice keeps only personas priced at or above it", async () => {
    const app = await setup();
    const res = await app.inject({ method: "GET", url: "/personas?minPrice=70" });
    const prices: number[] = res.json().map((p: { price: number }) => p.price);
    expect(prices.length).toBeGreaterThan(0);
    expect(prices.every((p) => p >= 70)).toBe(true);
  });

  it("minPrice and maxPrice together give the range", async () => {
    const app = await setup();
    const res = await app.inject({ method: "GET", url: "/personas?minPrice=50&maxPrice=60" });
    const prices: number[] = res.json().map((p: { price: number }) => p.price);
    expect(prices.length).toBeGreaterThan(0);
    expect(prices.every((p) => p >= 50 && p <= 60)).toBe(true);
  });
});
