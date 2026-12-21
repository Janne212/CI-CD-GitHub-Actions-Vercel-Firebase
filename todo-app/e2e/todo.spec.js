import { test, expect } from '@playwright/test'
 
test('thêm rồi hoàn thành một việc', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Tên công việc').fill('Nộp báo cáo')
  await page.getByRole('button', { name: 'Thêm' }).click()
  await page.getByRole('checkbox', { name: 'Nộp báo cáo' }).check()
  await expect(page.getByText('Còn 0 việc')).toBeVisible()
})

test('tải lại trang vẫn còn danh sách', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Tên công việc').fill('Mua sữa')
  await page.getByRole('button', { name: 'Thêm' }).click()
  await page.getByRole('checkbox', { name: 'Mua sữa' }).check()
  await page.reload()
  await expect(page.getByRole('checkbox', { name: 'Mua sữa' })).toBeChecked()
})

test('trang có tiêu đề "Công việc của tôi"', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle('Công việc của tôi')
})
