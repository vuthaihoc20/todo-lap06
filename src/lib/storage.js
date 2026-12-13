import { reportStorageError } from './firebase'

export function loadTasks() {
  try {
    const tasks = JSON.parse(localStorage.getItem('todos') ?? '[]')
    if (!Array.isArray(tasks) || !tasks.every(task =>
      typeof task?.id === 'string' && typeof task.title === 'string' &&
      typeof task.done === 'boolean')) {
      throw new Error('Invalid task list')
    }
    return tasks
  } catch {
    reportStorageError()
    return []
  }
}
