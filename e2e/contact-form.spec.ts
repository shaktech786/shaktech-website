import { expect, test, type Page } from "@playwright/test"

const fill = async (page: Page, email: string, message: string) => {
  await page.goto("/contact")
  await page.getByLabel("Full Name").fill("Ada Lovelace")
  await page.getByLabel("Email Address").fill(email)
  await page.getByLabel("Message").fill(message)
}

const trackContactRequests = async (page: Page) => {
  const requests: string[] = []
  await page.route("**/api/contact", async (route) => {
    requests.push(route.request().postData() ?? "")
    await route.fulfill({ json: { success: true } })
  })
  return requests
}

test("an email the browser accepts but the form rejects shows its error", async ({ page }) => {
  const requests = await trackContactRequests(page)
  await fill(page, "a@b", "A message long enough to pass.")
  await page.getByRole("button", { name: /send/i }).click()

  const email = page.getByLabel("Email Address")
  await expect(page.getByText("Please enter a valid email address")).toBeVisible()
  await expect(email).toHaveAttribute("aria-invalid", "true")
  await expect(email).toHaveAttribute("aria-describedby", "email-error")
  expect(requests).toHaveLength(0)
})

test("a message under 10 characters shows its error", async ({ page }) => {
  const requests = await trackContactRequests(page)
  await fill(page, "ada@example.com", "Hello")
  await page.getByRole("button", { name: /send/i }).click()

  const message = page.getByLabel("Message")
  await expect(page.getByText("Message must be at least 10 characters")).toBeVisible()
  await expect(message).toHaveAttribute("aria-invalid", "true")
  await expect(message).toHaveAttribute("aria-describedby", "message-error")
  expect(requests).toHaveLength(0)
})

test("email and message validate when the visitor leaves the field", async ({ page }) => {
  await page.goto("/contact")
  await page.getByLabel("Email Address").fill("a@b")
  await page.getByLabel("Message").fill("Hi")
  await page.getByLabel("Full Name").focus()

  await expect(page.getByText("Please enter a valid email address")).toBeVisible()
  await expect(page.getByText("Message must be at least 10 characters")).toBeVisible()
})

test("a valid form is sent and shows the sent state", async ({ page }) => {
  const requests = await trackContactRequests(page)
  await fill(page, "ada@example.com", "A message long enough to pass.")
  await page.getByRole("button", { name: /send/i }).click()

  await expect(page.getByRole("heading", { name: /sent/i })).toBeVisible()
  expect(requests).toHaveLength(1)
})
