import { expect, test } from "@playwright/test"

test("the offers page has an entry price below the first level", async ({ page }) => {
  await page.goto("/offers")
  const smallJob = page.locator("#small-job")
  await expect(smallJob.getByRole("heading", { name: "Small job" })).toBeVisible()
  await expect(smallJob.getByText("$1,500", { exact: true })).toBeVisible()
  await expect(smallJob.getByRole("link", { name: "Ask about a small job" })).toHaveAttribute("href", "/contact")
})

test("the MVP stages add up to the MVP price", async ({ page }) => {
  await page.goto("/offers")
  const mvpPrice = await page.locator("#mvp").getByText("$25,000", { exact: true }).innerText()
  const stages = await page.locator("#stages [data-stage-price]").allInnerTexts()
  const dollars = (text: string) => Number(text.replace(/[$,]/g, ""))

  expect(stages).toHaveLength(4)
  expect(stages.map(dollars).reduce((sum, amount) => sum + amount, 0)).toBe(dollars(mvpPrice))
})

test("the pricing page links to the small job", async ({ page }) => {
  await page.goto("/pricing")
  await page.getByRole("main").getByRole("link", { name: "small job" }).click()
  await expect(page).toHaveURL(/\/offers#small-job$/)
  await expect(page.locator("#small-job")).toBeInViewport()
})

test("a small budget reaches the contact request", async ({ page }) => {
  let sent: Record<string, string> = {}
  await page.route("**/api/contact", async (route) => {
    sent = route.request().postDataJSON()
    await route.fulfill({ json: { success: true } })
  })
  await page.goto("/contact")
  await page.getByLabel("Full Name").fill("Ada Lovelace")
  await page.getByLabel("Email Address").fill("ada@example.com")
  await page.getByLabel("I'm interested in").selectOption({ label: "A small job" })
  await page.getByLabel("Budget Range").selectOption({ label: "Under $5,000" })
  await page.getByLabel("Message").fill("A message long enough to pass.")
  await page.getByRole("button", { name: /send/i }).click()

  await expect(page.getByRole("heading", { name: /sent/i })).toBeVisible()
  expect(sent).toMatchObject({ service: "small-job", budget: "under-5k" })
})

test("the offers page fits a phone screen", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto("/offers")
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  )
  expect(overflow).toBeLessThanOrEqual(0)
})
