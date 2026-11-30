import { describe, it, expect } from "vitest";
import { buildApp } from "../src/app.js";

describe("api harness", () => {
  it("serves /health", async () => {
    const app = await buildApp({ logger: false });
    const res = await app.inject({ method: "GET", url: "/health" });
    expect(res.json()).toEqual({ status: "ok" });
  });
});
