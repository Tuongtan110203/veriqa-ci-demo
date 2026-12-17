import { defineConfig, devices } from "@playwright/test";
import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path: path.resolve(__dirname, ".env.staging"),
});

export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  timeout: 30_000,
  expect: {
    timeout: 10_000,
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [
    ["list"],
    ["html", { open: "never" }],
    [
      "@veriqa-digiex/playwright-reporter",
      {
        apiUrl: process.env.VERIQA_API_URL || "https://221.121.1.229.sslip.io",
        apiToken: process.env.VERIQA_API_TOKEN,
        projectId: process.env.VERIQA_PROJECT_ID,
        environment: process.env.VERIQA_ENVIRONMENT || "staging",
      },
    ],
  ],
  use: {
    baseURL: process.env.BASE_URL || "https://veriqa-fe.vercel.app",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    trace: "retain-on-failure",
    headless: process.env.CI ? true : false,
    navigationTimeout: 30_000,
    ignoreHTTPSErrors: true,
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
