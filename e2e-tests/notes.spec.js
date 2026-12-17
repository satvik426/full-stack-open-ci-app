import { expect, test } from '@playwright/test'

test.describe('Notes CI App', () => {
  test('renders initial notes and allows adding a new note', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { name: 'Notes' })).toBeVisible()
    await expect(page.getByText('HTML is easy')).toBeVisible()

    await page.getByPlaceholder('new note').fill('Playwright verifies full stack')
    await page.getByRole('button', { name: 'save' }).click()
    await expect(page.getByText('Playwright verifies full stack')).toBeVisible()
  })

  test('health endpoint responds ok', async ({ request }) => {
    const res = await request.get('/health')
    expect(res.ok()).toBeTruthy()
    expect(await res.text()).toBe('ok')
  })
})
