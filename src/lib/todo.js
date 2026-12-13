export function createTask(title, id = crypto.randomUUID()) {
  const name = title.trim()
  if (!name) throw new Error('Vui lòng nhập tên công việc.')
  if (name.length > 100) throw new Error('Tên công việc tối đa 100 ký tự.')
  return { id, title: name, done: false }
}

export function toggleTask(tasks, id) {
  return tasks.map(task => task.id === id ? { ...task, done: !task.done } : task)
}

export function removeTask(tasks, id) {
  return tasks.filter(task => task.id !== id)
}

export function filterTasks(tasks, filter) {
  if (filter === 'all') return tasks
  return tasks.filter(task => task.done === (filter === 'done'))
}

export function countRemaining(tasks) {
  return filterTasks(tasks, 'active').length
}
