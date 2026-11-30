import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  timeout: 30_000,
  use: { baseURL: "http://localhost:5173" },
  webServer: [
    {
      command: "pnpm --filter @acme/api exec tsx src/index.ts",
      url: "http://localhost:3001/health",
      reuseExistingServer: false,
    },
    {
      command: "pnpm --filter @acme/web exec vite --port 5173 --strictPort",
      url: "http://localhost:5173",
      reuseExistingServer: false,
    },
  ],
});
