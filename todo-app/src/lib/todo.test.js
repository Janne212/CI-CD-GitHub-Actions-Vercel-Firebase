import { describe, it, expect } from 'vitest'
import { createTask, deleteTask, filterTasks } from './todo'
 
describe('createTask', () => {
  it('từ chối tên chỉ có khoảng trắng', () => {
    expect(() => createTask('   ')).toThrow()
  })
  it('chấp nhận tên đúng 100 ký tự', () => {
    expect(createTask('a'.repeat(100)).title).toHaveLength(100)
  })
})

describe('deleteTask', () => {
  it('chỉ xóa việc có id tương ứng', () => {
    const tasks = [
      { id: '1', title: 'Mua sữa', done: false },
      { id: '2', title: 'Mua sữa', done: true },
    ]
    expect(deleteTask(tasks, '1')).toEqual([tasks[1]])
  })
})

describe('filterTasks', () => {
  const active = { id: '1', title: 'Mua sữa', done: false }
  const done = { id: '2', title: 'Nộp báo cáo', done: true }

  it.each([
    ['all', [active, done]],
    ['active', [active]],
    ['done', [done]],
  ])('bộ lọc "%s" trả về đúng danh sách', (filter, expected) => {
    expect(filterTasks([active, done], filter)).toEqual(expected)
  })
})
