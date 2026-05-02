import React, { useEffect, useState } from 'react'
import { useStore } from '../store/useStore'
import { api } from '../api/client'

const STAGE_STEPS = ['profile_building','test_prep','shortlisting','applications','visa','loan']
const STAGE_LABELS = ['Profile','Test Prep','Shortlist','Apply','Visa','Loan']

export default function Dashboard() {
  const { profile, loanScore, setLoanScore, tasks, setActiveTab } = useStore()
  const [loading, setLoading] = useState(!loanScore)

  useEffect(() => {
    if (!profile || loanScore) return
    api.calcLoanScore({
      gre: profile.greScore || 260,
      gpa: profile.gpa,
      admits: 0,
      cosign: 1,
    }).then(s => { setLoanScore(s); setLoading(false) }).catch(() => setLoading(false))
  }, [profile])

  if (!profile) return null

  const stageIdx = STAGE_STEPS.indexOf(profile.stage)
  const doneTasks = tasks.filter(t => t.done).length
  const totalTasks = tasks.length

  return (
    <div style={{ padding: 32 }} className="fade-up">
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ fontSize: 13, color: 'var(--muted)', fontFamily: 'var(--mono)', marginBottom: 6 }}>
          {new Date().toLocaleDateString('en-IN', { weekday:'long', day:'numeric', month:'long' })}
        </div>
        <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5 }}>
          Welcome back, {profile.name.split(' ')[0]} 👋
        </h1>
        <p style={{ color: 'var(--muted2)', fontSize: 14, marginTop: 6 }}>
          {profile.targetProgram} → {profile.targetCountry} · Budget ₹{profile.budget}L
        </p>
      </div>

      {/* Journey Progress */}
      <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: 24, marginBottom: 20 }}>
        <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--mono)', marginBottom: 16, textTransform: 'uppercase', letterSpacing: 1 }}>Journey Progress</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
          {STAGE_LABELS.map((label, i) => {
            const done = i < stageIdx
            const current = i === stageIdx
            return (
              <React.Fragment key={label}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: '50%', border: `2px solid`,
                    borderColor: done ? 'var(--cyan)' : current ? 'var(--cyan)' : 'var(--border2)',
                    background: done ? 'var(--cyan)' : current ? 'var(--cyan-dim)' : 'var(--surface)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 12, color: done ? 'var(--bg)' : current ? 'var(--cyan)' : 'var(--muted)',
                    fontWeight: 700, zIndex: 1,
                  }}>
                    {done ? '✓' : i + 1}
                  </div>
                  <div style={{ fontSize: 11, color: current ? 'var(--cyan)' : done ? 'var(--muted2)' : 'var(--muted)', marginTop: 6, textAlign: 'center' }}>
                    {label}
                  </div>
                </div>
                {i < STAGE_LABELS.length - 1 && (
                  <div style={{ flex: 1, height: 2, background: i < stageIdx ? 'var(--cyan)' : 'var(--border)', marginBottom: 20 }} />
                )}
              </React.Fragment>
            )
          })}
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 20 }}>
        {/* Loan Score */}
        <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--mono)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>Loan Readiness</div>
          {loading ? (
            <div className="skeleton" style={{ height: 40, width: 80 }} />
          ) : (
            <>
              <div style={{ fontWeight: 800, fontSize: 36, color: loanScore?.verdict === 'high' ? 'var(--cyan)' : loanScore?.verdict === 'moderate' ? 'var(--amber)' : 'var(--red)', lineHeight: 1 }}>
                {loanScore?.total ?? '—'}<span style={{ fontSize: 16, fontWeight: 400, color: 'var(--muted)' }}>/100</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--muted2)', marginTop: 6 }}>{loanScore?.verdictText?.split('.')[0]}.</div>
            </>
          )}
        </div>

        {/* Tasks */}
        <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--mono)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>Tasks Done</div>
          <div style={{ fontWeight: 800, fontSize: 36, lineHeight: 1 }}>
            {doneTasks}<span style={{ fontSize: 16, fontWeight: 400, color: 'var(--muted)' }}>/{totalTasks || '—'}</span>
          </div>
          <div style={{ fontSize: 12, color: 'var(--muted2)', marginTop: 6 }}>
            {totalTasks === 0 ? 'Generate tasks to get started' : `${totalTasks - doneTasks} remaining`}
          </div>
        </div>

        {/* GRE */}
        <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--mono)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>GRE Score</div>
          <div style={{ fontWeight: 800, fontSize: 36, lineHeight: 1, color: profile.greScore ? 'var(--cyan)' : 'var(--muted)' }}>
            {profile.greScore || '—'}<span style={{ fontSize: 16, fontWeight: 400, color: 'var(--muted)' }}>{profile.greScore ? '/340' : ''}</span>
          </div>
          <div style={{ fontSize: 12, color: 'var(--muted2)', marginTop: 6 }}>
            {profile.greScore ? 'Score recorded' : 'Not yet taken'}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {[
          { icon: '✦', label: 'Generate Dream Path', sub: 'Get your personalised university plan', tab: 'dreampath', color: 'var(--violet)' },
          { icon: '◎', label: 'Chat with Copilot', sub: 'Ask anything about your journey', tab: 'chat', color: 'var(--cyan)' },
          { icon: '◈', label: 'View Tasks', sub: `${totalTasks - doneTasks} tasks need attention`, tab: 'tasks', color: 'var(--amber)' },
          { icon: '◆', label: 'Check Loan Score', sub: 'See your NBFC readiness in detail', tab: 'loan', color: 'var(--green)' },
        ].map(q => (
          <button key={q.tab} onClick={() => setActiveTab(q.tab)} style={{
            background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12,
            padding: '18px 20px', textAlign: 'left', transition: 'border-color 0.2s',
            display: 'flex', alignItems: 'flex-start', gap: 14,
          }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border2)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
          >
            <span style={{ fontSize: 20, color: q.color, marginTop: 2 }}>{q.icon}</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{q.label}</div>
              <div style={{ fontSize: 12, color: 'var(--muted2)' }}>{q.sub}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
