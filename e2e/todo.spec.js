import { test, expect } from '@playwright/test'

test.beforeEach(async ({page}) => {
  await page.goto('/')
  await page.getByLabel('Tên công việc').fill('Nộp báo cáo')
  await page.getByRole('button', {name:'Thêm'}).click()
})
test('thêm, hoàn thành và lọc', async ({page}) => {
  const task = page.getByRole('checkbox', {name:'Nộp báo cáo'})
  await task.check()
  await expect(page.getByText('Còn 0 việc')).toBeVisible()
  await page.getByText('Chưa xong', {exact:true}).click()
  await expect(task).toHaveCount(0)
  await page.getByText('Đã xong', {exact:true}).click()
  await expect(task).toBeChecked()
})
test('giữ trạng thái sau khi tải lại', async ({page}) => {
  await page.getByRole('checkbox').check()
  await page.reload()
  await expect(page.getByRole('checkbox', {name:'Nộp báo cáo'})).toBeChecked()
})
test('tiêu đề trang và phần ngày tháng', async ({page}) => {
  await expect(page).toHaveTitle('Công việc của tôi')
  await expect(page.locator('header time')).toBeVisible()
  await expect(page.locator('header')).not.toContainText(/✓|Gọn/)
})
