import { describe, expect, it, vi } from 'vitest'
import {
  addTask,
  filterTasks,
  loadTasks,
  parseTasks,
  persistTasks,
  removeTask,
  toggleTask,
  type Task,
} from './task-model'

const sampleTasks: Task[] = [
  { id: 'one', text: 'Write a note', completed: false },
  { id: 'two', text: 'Take a walk', completed: true },
]

describe('task actions', () => {
  it('adds a trimmed active task and ignores blank text', () => {
    expect(addTask(sampleTasks, '  Read a chapter  ', 'three')).toEqual([
      ...sampleTasks,
      { id: 'three', text: 'Read a chapter', completed: false },
    ])
    expect(addTask(sampleTasks, '   ', 'three')).toBe(sampleTasks)
  })

  it('toggles only the task with the matching id', () => {
    expect(toggleTask(sampleTasks, 'one')).toEqual([
      { ...sampleTasks[0], completed: true },
      sampleTasks[1],
    ])
    expect(toggleTask(sampleTasks, 'missing')).toEqual(sampleTasks)
  })

  it('removes the selected task', () => {
    expect(removeTask(sampleTasks, 'two')).toEqual([sampleTasks[0]])
    expect(removeTask(sampleTasks, 'missing')).toEqual(sampleTasks)
  })

  it('filters all, active, and completed tasks', () => {
    expect(filterTasks(sampleTasks, 'all')).toEqual(sampleTasks)
    expect(filterTasks(sampleTasks, 'active')).toEqual([sampleTasks[0]])
    expect(filterTasks(sampleTasks, 'completed')).toEqual([sampleTasks[1]])
  })
})

describe('task persistence', () => {
  it('loads valid tasks and ignores malformed records', () => {
    const data = JSON.stringify([
      ...sampleTasks,
      { id: 'bad', text: '', completed: false },
      { id: 5, text: 'Not a task', completed: false },
    ])

    expect(parseTasks(data)).toEqual(sampleTasks)
    expect(parseTasks('not json')).toEqual([])
    expect(parseTasks(null)).toEqual([])
  })

  it('reports unavailable storage when reading or writing throws', () => {
    expect(loadTasks(() => { throw new Error('blocked') })).toEqual({
      tasks: [],
      storageAvailable: false,
    })

    const write = vi.fn(() => {
      throw new Error('full')
    })
    expect(persistTasks(write, sampleTasks)).toBe(false)
  })

  it('serializes the current tasks when saving', () => {
    const write = vi.fn()
    expect(persistTasks(write, sampleTasks)).toBe(true)
    expect(write).toHaveBeenCalledWith(JSON.stringify(sampleTasks))
  })
})
