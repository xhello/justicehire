import { defineConfig, devices } from "@playwright/test";

// Tests run against a production build on its own port, so a dev server on 3000 is never reused by mistake.
const port = 3100;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  use: {
    baseURL: `http://127.0.0.1:${port}`,
  },
  projects: [
    {
      name: "desktop-chrome",
      testIgnore: "**/mobile.spec.ts",
      use: {
        browserName: "chromium",
        channel: "chrome",
        viewport: { width: 1440, height: 1000 },
      },
    },
    {
      name: "mobile-chrome",
      testMatch: "**/mobile.spec.ts",
      use: {
        ...devices["Pixel 7"],
        browserName: "chromium",
        channel: "chrome",
      },
    },
    {
      name: "mobile-webkit",
      testMatch: "**/mobile.spec.ts",
      use: { ...devices["iPhone 13"], browserName: "webkit" },
    },
  ],
  webServer: {
    command: `npm run build && npx next start --hostname 127.0.0.1 --port ${port}`,
    url: `http://127.0.0.1:${port}/es`,
    reuseExistingServer: false,
    timeout: 240_000,
  },
});
