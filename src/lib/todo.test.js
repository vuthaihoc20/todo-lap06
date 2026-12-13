import { it, expect } from 'vitest'
import { createTask, toggleTask, removeTask, filterTasks, countRemaining } from './todo'

it.each(['', '   ', 'a'.repeat(101)])('từ chối tên không hợp lệ %#', title => {
  expect(() => createTask(title)).toThrow()
})
it.each([1, 100])('chấp nhận %i ký tự sau khi cắt khoảng trắng', length => {
  const title = 'a'.repeat(length)
  expect(createTask(' ' + title + ' ').title).toBe(title)
})
const tasks = [createTask('Học', 'a'), { ...createTask('Đọc', 'b'), done: true }]
it('đảo trạng thái mà giữ nguyên bản gốc', () => {
  const next = toggleTask(tasks, 'a')
  expect(next[0].done).toBe(true)
  expect(tasks[0].done).toBe(false)
  expect(toggleTask(next, 'a')).toEqual(tasks)
})
it('chỉ xóa đúng id', () => expect(removeTask(tasks, 'b')).toEqual([tasks[0]]))
it('lọc theo trạng thái', () => {
  expect(filterTasks(tasks, 'all')).toEqual(tasks)
  expect(filterTasks(tasks, 'active')).toEqual([tasks[0]])
  expect(filterTasks(tasks, 'done')).toEqual([tasks[1]])
})
it('đếm việc còn lại', () => expect(countRemaining(tasks)).toBe(1))
