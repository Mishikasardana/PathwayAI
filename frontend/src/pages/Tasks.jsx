import React, { useState } from 'react'
import { useStore } from '../store/useStore'
import { api } from '../api/client'

const CAT_COLORS = {
  test_prep: 'var(--violet)', applications: 'var(--cyan)',
  documents: 'var(--amber)', visa: '#EC4899',
  loan: 'var(--green)', profile: 'var(--muted2)',
}

export default function Tasks() {
  const { profile, tasks, setTasks, toggleTask } = useStore()
  const [loading, setLoading] = useState(false)
  const [filter, setFilter] = useState('all')

  async function generate() {
    setLoading(true)
    try {
      const { tasks: t } = await api.generateTasks({ profile })
      setTasks(t)
    } catch (e) { console.error(e) }
    setLoading(false)
  }

  const categories = ['all', ...new Set(tasks.map(t => t.category))]
  const filtered = filter === 'all' ? tasks : tasks.filter(t => t.category === filter)
  const done = tasks.filter(t => t.done).length

  return (
    <div style={{ padding: 32 }} className="fade-up">
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: -0.5, marginBottom: 6 }}>Tasks</h1>
          <p style={{ color: 'var(--muted2)', fontSize: 14 }}>
            {tasks.length > 0 ? `${done}/${tasks.length} done` : 'AI-generated action plan for your journey'}
          </p>
        </div>
        <button onClick={generate} disabled={loading} style={{
          background: 'var(--cyan)', color: 'var(--bg)', border: 'none', borderRadius: 8,
          padding: '10px 18px', fontWeight: 700, fontSize: 13, opacity: loading ? 0.6 : 1,
        }}>
          {loading ? 'Generating…' : tasks.length ? '↻ Refresh Tasks' : '✦ Generate Tasks'}
        </button>
      </div>

      {tasks.length > 0 && (
        <>
          {/* Progress bar */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ height: 4, background: 'var(--border)', borderRadius: 2 }}>
              <div style={{ height: 4, background: 'var(--cyan)', borderRadius: 2, width: `${(done / tasks.length) * 100}%`, transition: 'width 0.4s' }} />
            </div>
          </div>

          {/* Category filter */}
          <div style={{ display: 'flex', gap: 6, marginBottom: 20, flexWrap: 'wrap' }}>
            {categories.map(c => (
              <button key={c} onClick={() => setFilter(c)} style={{
                padding: '5px 12px', borderRadius: 6, border: '1px solid',
                borderColor: filter === c ? 'var(--cyan)' : 'var(--border)',
                background: filter === c ? 'var(--cyan-dim)' : 'transparent',
                color: filter === c ? 'var(--cyan)' : 'var(--muted2)',
                fontSize: 12, fontFamily: 'var(--mono)',
              }}>
                {c.replace('_', ' ')}
              </button>
            ))}
          </div>

          {/* Task list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {filtered.map(task => (
              <div key={task.id} onClick={() => toggleTask(task.id)} style={{
                background: 'var(--card)', border: '1px solid',
                borderColor: task.done ? 'var(--border)' : 'var(--border)',
                borderRadius: 10, padding: '14px 18px',
                display: 'flex', gap: 14, alignItems: 'flex-start',
                cursor: 'pointer', opacity: task.done ? 0.5 : 1,
                transition: 'all 0.15s',
              }}>
                <div style={{
                  width: 20, height: 20, borderRadius: 4, flexShrink: 0,
                  border: `2px solid ${task.done ? 'var(--cyan)' : 'var(--border2)'}`,
                  background: task.done ? 'var(--cyan)' : 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 11, color: 'var(--bg)', marginTop: 1,
                }}>
                  {task.done && '✓'}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <span style={{ fontWeight: 600, fontSize: 14, textDecoration: task.done ? 'line-through' : 'none' }}>
                      {task.title}
                    </span>
                    <span style={{
                      fontSize: 10, padding: '2px 6px', borderRadius: 4, fontFamily: 'var(--mono)',
                      background: `${CAT_COLORS[task.category]}20`, color: CAT_COLORS[task.category],
                    }}>
                      {task.category.replace('_', ' ')}
                    </span>
                    <span className={`priority-${task.priority}`} style={{ fontSize: 10, fontFamily: 'var(--mono)', marginLeft: 'auto' }}>
                      {task.priority}
                    </span>
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--muted2)', lineHeight: 1.5 }}>{task.description}</div>
                  {task.dueDate && (
                    <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 6, fontFamily: 'var(--mono)' }}>
                      Due: {task.dueDate}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {tasks.length === 0 && !loading && (
        <div style={{ background: 'var(--card)', border: '1px dashed var(--border2)', borderRadius: 12, padding: 48, textAlign: 'center' }}>
          <div style={{ fontSize: 32, marginBottom: 12 }}>◈</div>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>No tasks yet</div>
          <div style={{ color: 'var(--muted2)', fontSize: 14 }}>
            Click "Generate Tasks" to get your personalised action plan.
          </div>
        </div>
      )}

      {loading && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[1,2,3,4,5].map(i => <div key={i} className="skeleton" style={{ height: 72 }} />)}
        </div>
      )}
    </div>
  )
}
