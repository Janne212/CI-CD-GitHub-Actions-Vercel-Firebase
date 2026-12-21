export function createTask(title) {
  const name = title.trim()
  if (name.length === 0) throw new Error('Tên công việc không được để trống.')
  if (name.length > 100) throw new Error('Tên công việc dài tối đa 100 ký tự.')
  return { id: crypto.randomUUID(), title: name, done: false }
}

export function toggleTask(tasks, id) {
  return tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
}

export function deleteTask(tasks, id) {
  return tasks.filter((t) => t.id !== id)
}

export function filterTasks(tasks, filter) {
  if (filter === 'active') return tasks.filter((t) => !t.done)
  if (filter === 'done') return tasks.filter((t) => t.done)
  return tasks
}

export function countRemaining(tasks) {
  return tasks.filter((t) => !t.done).length
}

export function loadTasks() {
  return JSON.parse(localStorage.getItem('todos') ?? '[]')
}