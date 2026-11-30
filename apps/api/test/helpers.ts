import { buildApp } from "../src/app.js";

let n = 0;

export async function setup() {
  const app = await buildApp({ logger: false });
  return app;
}

export async function registerUser(app: Awaited<ReturnType<typeof setup>>) {
  const tag = `${process.pid}-${Date.now()}-${++n}`;
  const body = { username: `user${n}x`, email: `u${tag}@test.dev`, password: "secret123" };
  const res = await app.inject({ method: "POST", url: "/auth/register", payload: body });
  const { token, user } = res.json();
  return { token, user, ...body, auth: { authorization: `Bearer ${token}` } };
}
