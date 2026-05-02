import React from 'react'
import { useStore } from '../store/useStore'

const NAV = [
  { id: 'dashboard', icon: '⬡', label: 'Dashboard' },
  { id: 'dreampath', icon: '✦', label: 'Dream Path' },
  { id: 'tasks',     icon: '◈', label: 'Tasks' },
  { id: 'chat',      icon: '◎', label: 'AI Copilot' },
  { id: 'loan',      icon: '◆', label: 'Loan Score' },
]

export default function Sidebar() {
  const { activeTab, setActiveTab, profile } = useStore()

  return (
    <aside style={{
      width: 220, flexShrink: 0,
      background: 'var(--surface)',
      borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column',
      height: '100vh', position: 'sticky', top: 0,
    }}>
      {/* Logo */}
      <div style={{ padding: '24px 20px 20px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ fontWeight: 800, fontSize: 18, letterSpacing: -0.5, lineHeight: 1 }}>
          <span style={{ color: 'var(--cyan)' }}>|</span>PathwayAI
        </div>
        {profile && (
          <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 6, fontFamily: 'var(--mono)' }}>
            {profile.name}
          </div>
        )}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 10px' }}>
        {NAV.map(n => {
          const active = activeTab === n.id
          return (
            <button key={n.id} onClick={() => setActiveTab(n.id)} style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: 10,
              padding: '10px 12px', borderRadius: 8, marginBottom: 2,
              border: 'none',
              background: active ? 'var(--cyan-dim)' : 'transparent',
              color: active ? 'var(--cyan)' : 'var(--muted2)',
              fontWeight: active ? 600 : 400,
              fontSize: 14, textAlign: 'left',
              transition: 'all 0.15s',
            }}>
              <span style={{ fontSize: 16, opacity: active ? 1 : 0.6 }}>{n.icon}</span>
              {n.label}
            </button>
          )
        })}
      </nav>

      {/* Stage indicator */}
      {profile && (
        <div style={{ padding: 16, borderTop: '1px solid var(--border)' }}>
          <div style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6, fontFamily: 'var(--mono)' }}>
            Current Stage
          </div>
          <div style={{ fontSize: 12, color: 'var(--text)', fontWeight: 600 }}>
            {STAGE_LABELS[profile.stage] || profile.stage}
          </div>
        </div>
      )}
    </aside>
  )
}

const STAGE_LABELS = {
  profile_building: 'Profile Building',
  test_prep: 'Test Preparation',
  shortlisting: 'Shortlisting',
  applications: 'Applications',
  visa: 'Visa & Docs',
  loan: 'Loan Application',
}
