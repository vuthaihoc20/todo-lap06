import { useState } from 'react'
import { createTask, toggleTask, removeTask, filterTasks, countRemaining } from './lib/todo'
import { track } from './lib/analytics'
import { loadTasks } from './lib/storage'

const filters = { all: 'Tất cả', active: 'Chưa xong', done: 'Đã xong' }

export default function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [title, setTitle] = useState('')
  const [filter, setFilter] = useState('all')
  const [error, setError] = useState('')
  const visible = filterTasks(tasks, filter)

  function save(next) {
    setTasks(next)
    localStorage.setItem('todos', JSON.stringify(next))
  }

  function add(event) {
    event.preventDefault()
    let task
    try {
      task = createTask(title)
    } catch (err) {
      track('task_invalid', { reason: title.trim() ? 'too_long' : 'empty' })
      setError(err.message)
      return
    }
    save([task, ...tasks])
    track('add_task', { title_length: task.title.length })
    setTitle('')
    setError('')
    if (filter === 'done') setFilter('all')
  }

  return <main>
    <header><strong><i>✓</i> Gọn</strong>
      <time>{new Date().toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'long' })}</time>
    </header>
    <section>
      <div className="heading">
        <h1>Công việc của tôi</h1>
        <span role="status">Còn {countRemaining(tasks)} việc</span>
      </div>
      <form onSubmit={add}>
        <label htmlFor="title">Tên công việc</label>
        <div className="entry">
          <input id="title" placeholder="Bạn cần làm gì?" value={title}
            onChange={e => { setTitle(e.target.value); setError('') }} />
          <button className="add"><b aria-hidden="true">＋</b> Thêm</button>
        </div>
        {error && <p role="alert">{error}</p>}
      </form>
      <nav aria-label="Lọc công việc">
        {Object.entries(filters).map(([key, label]) =>
          <button key={key} aria-pressed={filter === key} onClick={() => {
            if (key !== filter) track('change_filter', { filter: key })
            setFilter(key)
          }}>{label}</button>)}
      </nav>
      {visible.length === 0 && <div className="empty">
        <svg width="88" height="74" viewBox="0 0 88 74" fill="none" aria-hidden="true">
          <circle cx="42" cy="38" r="34" fill="#e4f2e8"/>
          <g transform="rotate(9 44 36)" stroke="#236755" strokeWidth="2" strokeLinecap="round">
            <rect x="24" y="11" width="40" height="52" rx="6" fill="white"/>
            <rect x="35" y="7" width="18" height="9" rx="3" fill="#f9cb70"/>
            <path d="m31 29 3 3 5-6m-8 16 3 3 5-6m5-10h12m-12 13h12M31 53h19"/>
          </g>
          <path d="M10 18h10m-5-5v10m54 26h12m-6-6v12" stroke="#d69c35" strokeWidth="2"/>
        </svg>
        <p>{!tasks.length ? 'Chưa có công việc nào' : filter === 'done' ? 'Chưa có việc đã xong' : 'Bạn đã hoàn thành tất cả!'}</p>
      </div>}
      <ul>{visible.map(task => <li key={task.id}>
        <label><input type="checkbox" checked={task.done}
          onChange={() => {
            save(toggleTask(tasks, task.id))
            if (!task.done) track('complete_task')
          }} />
          <span>{task.title}</span></label>
        <button className="delete" onClick={() => {
          save(removeTask(tasks, task.id))
          track('delete_task', { was_done: task.done })
        }}>Xóa</button>
      </li>)}</ul>
    </section>
    {new URLSearchParams(location.search).get('debug') === '1' &&
      <button onClick={() => { throw new Error('Lỗi thử Crashlytics') }}>Gây lỗi thử</button>}
  </main>
}
