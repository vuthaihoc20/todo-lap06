import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { it, expect, vi } from 'vitest'
import App from './App'
import { track } from './lib/analytics'

vi.mock('./lib/analytics', () => ({ track: vi.fn() }))

it('chỉ gửi mã phân loại và số liệu khi tương tác', async () => {
  localStorage.clear()
  const user = userEvent.setup()
  render(<App />)
  const input = screen.getByLabelText('Tên công việc')
  const add = screen.getByRole('button', { name: 'Thêm' })
  await user.click(add)
  await user.click(input)
  await user.paste('a'.repeat(101))
  await user.click(add)
  await user.clear(input)
  await user.type(input, '  Học  ')
  await user.click(add)
  await user.click(screen.getByRole('checkbox'))
  await user.click(screen.getByText('Đã xong'))
  await user.click(screen.getByText('Xóa'))
  expect(track.mock.calls).toEqual([
    ['task_invalid', { reason: 'empty' }],
    ['task_invalid', { reason: 'too_long' }],
    ['add_task', { title_length: 3 }],
    ['complete_task'],
    ['change_filter', { filter: 'done' }],
    ['delete_task', { was_done: true }],
  ])
})
