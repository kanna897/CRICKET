import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: [["list"], ["html", { open: "never", outputFolder: "playwright-report" }]],
  globalSetup: "./e2e/global-setup.ts",
  globalTeardown: "./e2e/global-teardown.ts",
  webServer: process.env.E2E_START_LOCAL === "true" ? {
    command: "npm run start -- --hostname 127.0.0.1",
    url: "http://127.0.0.1:3000",
    reuseExistingServer: false,
    timeout: 60_000,
    env: { E2E_SUPABASE_SERVICE_ROLE_KEY: "" },
  } : undefined,
  use: {
    baseURL: process.env.E2E_START_LOCAL === "true" ? "http://127.0.0.1:3000" : process.env.E2E_BASE_URL || "http://localhost:3000",
    channel: "msedge",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "desktop-edge", testIgnore: /mobile\.spec\.ts/, use: { ...devices["Desktop Edge"] } },
    { name: "mobile-edge", testMatch: /(?:smoke|mobile)\.spec\.ts/, use: { ...devices["Pixel 7"], channel: "msedge" } },
  ],
});
