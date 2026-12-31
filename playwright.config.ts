import { defineConfig } from "@playwright/test"

export default defineConfig({
  testDir: "e2e",
  use: { baseURL: "http://localhost:3100" },
  webServer: {
    command: "npm run start -- --port 3100",
    url: "http://localhost:3100/contact",
    // A server already on the port may hold mail credentials, so never reuse one.
    reuseExistingServer: false,
    // Set but empty, so that Next does not fill them in from local files and no
    // test can send mail or post to the error webhook.
    env: { GMAIL_USER: "", GMAIL_APP_PASSWORD: "", ERROR_WEBHOOK_URL: "" },
  },
})
