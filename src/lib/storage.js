export function loadTasks() {
  return JSON.parse(localStorage.getItem('todos') ?? '[]')
}
