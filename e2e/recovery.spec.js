import { test, expect } from '@playwright/test'

test('thêm và lưu lại sau khi JSON hỏng', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => localStorage.setItem('todos', '{hỏng'))
  await page.reload()
  await expect(page.getByText('Còn 0 việc')).toBeVisible()
  await page.getByLabel('Tên công việc').fill('Khôi phục')
  await page.getByRole('button', {name:'Thêm'}).click()
  await page.reload()
  await expect(page.getByRole('checkbox', {name:'Khôi phục'})).toBeVisible()
})
