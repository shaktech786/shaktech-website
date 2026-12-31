import { expect, test, type APIRequestContext } from "@playwright/test"

const submission = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  message: "A message long enough to pass.",
}

// Each test posts as its own visitor, so the per-address rate limit never
// decides the result.
const post = (request: APIRequestContext, ip: string, path: string, data: object) =>
  request.post(path, { headers: { "x-forwarded-for": ip }, data })

test("the home page renders", async ({ page }) => {
  await page.goto("/")
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible()
})

test("the retired event offer lands on the current offers", async ({ request }) => {
  const response = await request.get("/momentum", { maxRedirects: 0 })
  expect(response.status()).toBe(308)
  expect(response.headers().location).toBe("/offers")
})

test("a filled honeypot is refused", async ({ request }) => {
  const response = await post(request, "192.0.2.1", "/api/contact", {
    ...submission,
    hp_leave_blank: "https://spam.example",
    elapsedMs: 60_000,
  })
  expect(response.status()).toBe(400)
})

test("a submission made too fast is refused", async ({ request }) => {
  const response = await post(request, "192.0.2.2", "/api/contact", { ...submission, elapsedMs: 300 })
  expect(response.status()).toBe(400)
})

// The test server has no mail credentials, so 503 means the spam check let the
// submission through and nothing was sent.
test("a slow submission, or one from a tab with no timing, passes the spam check", async ({ request }) => {
  for (const extra of [{ elapsedMs: 60_000, hp_leave_blank: "" }, {}]) {
    const response = await post(request, "192.0.2.3", "/api/contact", { ...submission, ...extra })
    expect(response.status()).toBe(503)
  }
})

test("an incomplete submission is refused", async ({ request }) => {
  const response = await post(request, "192.0.2.4", "/api/contact", { name: "Ada Lovelace" })
  expect(response.status()).toBe(400)
  expect(await response.json()).toEqual({ error: "Name, email, and message are required" })
})

test("error reports are rate limited", async ({ request }) => {
  const statuses: number[] = []
  for (let attempt = 0; attempt < 21; attempt++) {
    const response = await post(request, "192.0.2.5", "/api/error", { error: "smoke test" })
    statuses.push(response.status())
  }
  expect(statuses).toEqual([...Array(20).fill(200), 429])
})

test("the form sends its spam check fields, out of a visitor's way", async ({ page }) => {
  let sent: Record<string, unknown> = {}
  await page.route("**/api/contact", async (route) => {
    sent = route.request().postDataJSON()
    await route.fulfill({ json: { success: true } })
  })
  await page.goto("/contact")

  const honeypot = page.locator('input[name="hp_leave_blank"]')
  await expect(honeypot).toHaveAttribute("tabindex", "-1")
  await expect(honeypot).toHaveAttribute("autocomplete", "off")
  await expect(honeypot).not.toBeInViewport()
  await expect(page.locator('[aria-hidden="true"]').filter({ has: honeypot })).toHaveCount(1)

  await page.getByLabel("Full Name").fill(submission.name)
  await page.getByLabel("Email Address").fill(submission.email)
  await page.getByLabel("Message").fill(submission.message)
  await page.getByRole("button", { name: /send/i }).click()

  await expect(page.getByRole("heading", { name: /sent/i })).toBeVisible()
  expect(sent.hp_leave_blank).toBe("")
  expect(sent.elapsedMs).toEqual(expect.any(Number))
})
