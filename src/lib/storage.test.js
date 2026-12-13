import { afterEach, it, expect, vi } from 'vitest'
import { loadTasks } from './storage'
import { reportStorageError } from './firebase'

vi.mock('./firebase', () => ({ reportStorageError: vi.fn() }))
afterEach(() => {
  localStorage.clear()
  vi.clearAllMocks()
})

it.each(['{hỏng', 'null', '[{"done":false}]'])('phục hồi dữ liệu lỗi %s', value => {
  localStorage.setItem('todos', value)
  expect(loadTasks()).toEqual([])
  expect(reportStorageError).toHaveBeenCalledOnce()
})

it('không báo lỗi khi chưa có dữ liệu', () => {
  expect(loadTasks()).toEqual([])
  expect(reportStorageError).not.toHaveBeenCalled()
})
