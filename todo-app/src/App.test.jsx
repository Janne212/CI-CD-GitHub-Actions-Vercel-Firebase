import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { it, expect, beforeEach } from 'vitest'
import App from './App'
 
beforeEach(() => localStorage.clear())
 
it('thêm việc mới và cập nhật bộ đếm', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.type(screen.getByLabelText('Tên công việc'), 'Mua sữa')
  await user.click(screen.getByRole('button', { name: 'Thêm' }))
  expect(screen.getByText('Mua sữa')).toBeInTheDocument()
  expect(screen.getByText('Còn 1 việc')).toBeInTheDocument()
})

it('xóa đúng việc được chọn và cập nhật bộ đếm', async () => {
  const user = userEvent.setup()
  render(<App />)
  const input = screen.getByLabelText('Tên công việc')
  await user.type(input, 'Mua sữa{Enter}')
  await user.type(input, 'Nộp báo cáo{Enter}')

  const item = screen.getByRole('checkbox', { name: 'Mua sữa' }).closest('li')
  await user.click(within(item).getByRole('button', { name: 'Xóa' }))

  expect(screen.queryByText('Mua sữa')).not.toBeInTheDocument()
  expect(screen.getByText('Nộp báo cáo')).toBeInTheDocument()
  expect(screen.getByText('Còn 1 việc')).toBeInTheDocument()
})

it('lọc theo trạng thái mà không làm đổi bộ đếm', async () => {
  const user = userEvent.setup()
  render(<App />)
  const input = screen.getByLabelText('Tên công việc')
  await user.type(input, 'Mua sữa{Enter}')
  await user.type(input, 'Nộp báo cáo{Enter}')
  await user.click(screen.getByRole('checkbox', { name: 'Nộp báo cáo' }))

  await user.click(screen.getByRole('button', { name: 'Chưa xong' }))
  expect(screen.getByText('Mua sữa')).toBeInTheDocument()
  expect(screen.queryByText('Nộp báo cáo')).not.toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Đã xong' }))
  expect(screen.queryByText('Mua sữa')).not.toBeInTheDocument()
  expect(screen.getByText('Nộp báo cáo')).toBeInTheDocument()
  expect(screen.getByText('Còn 1 việc')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Đã xong' })).toHaveAttribute('aria-pressed', 'true')

  await user.click(screen.getByRole('button', { name: 'Tất cả' }))
  expect(screen.getAllByRole('listitem')).toHaveLength(2)
})

it('giữ danh sách và trạng thái khi mở lại trang', async () => {
  const user = userEvent.setup()
  const { unmount } = render(<App />)
  await user.type(screen.getByLabelText('Tên công việc'), 'Mua sữa{Enter}')
  await user.click(screen.getByRole('checkbox', { name: 'Mua sữa' }))
  unmount()

  render(<App />)
  expect(screen.getByRole('checkbox', { name: 'Mua sữa' })).toBeChecked()
  expect(screen.getByText('Còn 0 việc')).toBeInTheDocument()
})
