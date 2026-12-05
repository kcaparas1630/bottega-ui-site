import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "browser-tests",
  use: { baseURL: "http://localhost:4340" },
  webServer: {
    command: "bun run build && bun run start -p 4340",
    url: "http://localhost:4340",
    reuseExistingServer: true,
    env: { SITE_ADDRESS: "http://localhost:4340" },
    timeout: 300_000,
  },
  projects: [
    { name: "phone", use: { ...devices["Pixel 7"] } },
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
  ],
});
