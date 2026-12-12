export interface Task {
  id: string
  text: string
  completed: boolean
}

export type TaskFilter = 'all' | 'active' | 'completed'

export interface LoadedTasks {
  tasks: Task[]
  storageAvailable: boolean
}

export function addTask(tasks: Task[], text: string, id: string): Task[] {
  const trimmedText = text.trim()
  if (!trimmedText) return tasks

  return [...tasks, { id, text: trimmedText, completed: false }]
}

export function toggleTask(tasks: Task[], id: string): Task[] {
  return tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task,
  )
}

export function removeTask(tasks: Task[], id: string): Task[] {
  return tasks.filter((task) => task.id !== id)
}

export function filterTasks(tasks: Task[], filter: TaskFilter): Task[] {
  if (filter === 'active') return tasks.filter((task) => !task.completed)
  if (filter === 'completed') return tasks.filter((task) => task.completed)
  return tasks
}

export function parseTasks(serialized: string | null): Task[] {
  if (!serialized) return []

  try {
    const parsed: unknown = JSON.parse(serialized)
    if (!Array.isArray(parsed)) return []

    return parsed.filter(
      (task): task is Task =>
        typeof task === 'object' &&
        task !== null &&
        typeof task.id === 'string' &&
        task.id.length > 0 &&
        typeof task.text === 'string' &&
        task.text.trim().length > 0 &&
        typeof task.completed === 'boolean',
    )
  } catch {
    return []
  }
}

export function loadTasks(read: () => string | null): LoadedTasks {
  try {
    return { tasks: parseTasks(read()), storageAvailable: true }
  } catch {
    return { tasks: [], storageAvailable: false }
  }
}

export function persistTasks(
  write: (serialized: string) => void,
  tasks: Task[],
): boolean {
  try {
    write(JSON.stringify(tasks))
    return true
  } catch {
    return false
  }
}
