import { useState, type FormEvent } from 'react'
import {
  addTask,
  filterTasks,
  loadTasks,
  persistTasks,
  removeTask,
  toggleTask,
  type Task,
  type TaskFilter,
} from './task-model'
import './App.css'

const STORAGE_KEY = 'taskwell.tasks'
const FILTER_OPTIONS: { label: string; value: TaskFilter }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
]
const DATE_LABEL = new Intl.DateTimeFormat('en', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
}).format(new Date())

function App() {
  const [storedTasks] = useState(() =>
    loadTasks(() => window.localStorage.getItem(STORAGE_KEY)),
  )
  const [tasks, setTasks] = useState<Task[]>(storedTasks.tasks)
  const [storageAvailable, setStorageAvailable] = useState(
    storedTasks.storageAvailable,
  )
  const [filter, setFilter] = useState<TaskFilter>('all')
  const [newTask, setNewTask] = useState('')

  const activeCount = tasks.filter((task) => !task.completed).length
  const visibleTasks = filterTasks(tasks, filter)

  function commitTasks(nextTasks: Task[]) {
    setTasks(nextTasks)
    if (
      storageAvailable &&
      !persistTasks(
        (value) => window.localStorage.setItem(STORAGE_KEY, value),
        nextTasks,
      )
    ) {
      setStorageAvailable(false)
    }
  }

  function handleAddTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!newTask.trim()) return

    commitTasks(addTask(tasks, newTask, crypto.randomUUID()))
    setNewTask('')
  }

  return (
    <main className="app-shell">
      <header className="page-header">
        <a className="brand" href="/" aria-label="Taskwell home">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>taskwell</span>
        </a>
        <span className="date-label">{DATE_LABEL}</span>
      </header>

      <section className="intro" aria-labelledby="page-title">
        <p className="eyebrow">A LITTLE SPACE TO GET THINGS DONE</p>
        <h1 id="page-title">Make room for what matters.</h1>
        <p className="intro-copy">
          One thing at a time is a lovely way to begin.
        </p>
      </section>

      <section className="task-card" aria-label="Your to-do list">
        <form className="task-form" onSubmit={handleAddTask}>
          <label className="sr-only" htmlFor="new-task">
            Add a task
          </label>
          <input
            id="new-task"
            type="text"
            value={newTask}
            onChange={(event) => setNewTask(event.target.value)}
            placeholder="What needs doing?"
            maxLength={160}
            autoComplete="off"
          />
          <button className="add-button" type="submit" disabled={!newTask.trim()}>
            <span aria-hidden="true">+</span> Add task
          </button>
        </form>

        <div className="list-toolbar">
          <div className="list-heading">
            <h2>Your list</h2>
            <p aria-live="polite">
              {activeCount} {activeCount === 1 ? 'thing' : 'things'} left
            </p>
          </div>
          <div className="filters" role="group" aria-label="Filter tasks">
            {FILTER_OPTIONS.map((option) => (
              <button
                key={option.value}
                className="filter-button"
                type="button"
                aria-pressed={filter === option.value}
                onClick={() => setFilter(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {visibleTasks.length > 0 ? (
          <ul className="task-list">
            {visibleTasks.map((task) => (
              <li className="task-row" key={task.id}>
                <label className="task-label">
                  <input
                    className="task-checkbox"
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => commitTasks(toggleTask(tasks, task.id))}
                    aria-label={`${task.completed ? 'Mark active' : 'Complete'}: ${task.text}`}
                  />
                  <span className="custom-check" aria-hidden="true">
                    <svg viewBox="0 0 16 16" focusable="false">
                      <path d="m3.5 8.2 2.8 2.8 6.2-6.2" />
                    </svg>
                  </span>
                  <span className={task.completed ? 'task-text is-complete' : 'task-text'}>
                    {task.text}
                  </span>
                </label>
                <button
                  className="remove-button"
                  type="button"
                  aria-label={`Remove ${task.text}`}
                  onClick={() => commitTasks(removeTask(tasks, task.id))}
                >
                  <span aria-hidden="true">×</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="empty-state">
            <span className="empty-spark" aria-hidden="true">✳</span>
            <p className="empty-title">
              {tasks.length === 0
                ? 'A fresh page.'
                : filter === 'active'
                  ? 'Nothing left to do.'
                  : 'No completed tasks yet.'}
            </p>
            <p className="empty-copy">
              {tasks.length === 0
                ? 'Add a task above and take it from there.'
                : filter === 'active'
                  ? 'You’ve made it through your list.'
                  : 'The little wins will show up here.'}
            </p>
          </div>
        )}

        <footer className="list-footer">
          <span>
            {tasks.length === 0
              ? 'A small step is still a step.'
              : `${tasks.length} ${tasks.length === 1 ? 'task' : 'tasks'} in your list`}
          </span>
          {storageAvailable ? (
            <span className="save-note">
              <span className="save-dot" aria-hidden="true" /> Saved on this device
            </span>
          ) : (
            <span className="storage-warning" role="status">
              This browser could not save your list.
            </span>
          )}
        </footer>
      </section>

      <p className="page-note">No rush. You’re right where you need to be.</p>
    </main>
  )
}

export default App
