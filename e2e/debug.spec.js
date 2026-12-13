import { test, expect } from '@playwright/test'

test('chỉ cho gây lỗi thử khi có debug=1', async ({ page }) => {
  await page.goto('/')
  const button = page.getByRole('button', { name: 'Gây lỗi thử' })
  await expect(page.getByLabel('Tên công việc')).toBeVisible()
  await expect(button).toHaveCount(0)
  await page.goto('/?debug=1')
  const error = page.waitForEvent('pageerror')
  await button.click()
  expect((await error).message).toContain('Lỗi thử Crashlytics')
})
