import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { it, expect, beforeEach } from 'vitest'
import App from './App'

beforeEach(() => localStorage.clear())

async function setup(title = 'Mua sữa') {
  const user = userEvent.setup()
  render(<App />)
  await user.type(screen.getByLabelText('Tên công việc'), title)
  await user.click(screen.getByRole('button', { name: 'Thêm' }))
  return user
}

it('thêm việc và cập nhật bộ đếm', async () => {
  await setup()
  expect(screen.getByText('Mua sữa')).toBeInTheDocument()
  expect(screen.getByText('Còn 1 việc')).toBeInTheDocument()
})
it('báo lỗi tên trống', async () => {
  await setup('   ')
  expect(screen.getByRole('alert')).toBeVisible()
  expect(screen.queryByRole('checkbox')).toBeNull()
})
it('xóa việc khỏi màn hình và bộ nhớ', async () => {
  const user = await setup()
  await user.click(screen.getByText('Xóa'))
  expect(screen.queryByRole('checkbox')).toBeNull()
  expect(localStorage.getItem('todos')).toBe('[]')
})
