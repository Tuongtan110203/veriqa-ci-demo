import { defineConfig, devices, type ReporterDescription } from "@playwright/test";
import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path: path.resolve(__dirname, ".env.staging"),
});

const reporters: ReporterDescription[] = [
  ["list"],
  ["html", { open: "never" }],
];

// Only enable Veriqa reporter when both Project ID and API Token are configured
if (process.env.VERIQA_PROJECT_ID && process.env.VERIQA_API_TOKEN) {
  reporters.push(["@veriqa-digiex/playwright-reporter"]);
}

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
  reporter: reporters,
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
