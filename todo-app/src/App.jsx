import { useEffect, useState } from 'react'
import { countRemaining, createTask, deleteTask, loadTasks, toggleTask } from './lib/todo'

export default function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(tasks))
  }, [tasks])

  function handleAdd(e) {
    e.preventDefault()
    try {
      const task = createTask(title)
      setTasks([...tasks, task])
      setTitle('')
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  function handleToggle(id) {
    setTasks(toggleTask(tasks, id))
  }

  function handleDelete(id) {
    setTasks(deleteTask(tasks, id))
  }

  return (
    <main>
      <h1>Công việc của tôi</h1>

      <form onSubmit={handleAdd}>
        <label htmlFor="title">Tên công việc</label>
        <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <button type="submit">Thêm</button>
      </form>
      {error && <p role="alert">{error}</p>}

      <p>Còn {countRemaining(tasks)} việc</p>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <label>
              <input type="checkbox" checked={task.done} onChange={() => handleToggle(task.id)} />
              {task.title}
            </label>
            <button type="button" onClick={() => handleDelete(task.id)}>
              Xóa
            </button>
          </li>
        ))}
      </ul>
    </main>
  )
}