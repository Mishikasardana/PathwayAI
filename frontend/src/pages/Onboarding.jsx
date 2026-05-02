import React, { useState } from 'react'
import { api } from '../api/client'
import { useStore } from '../store/useStore'

const PROGRAMS = ['MS Computer Science','MS Data Science','MS Electrical Engineering',
  'MS Mechanical Engineering','MS Finance','MBA','MS Biomedical Engineering','MS Civil Engineering']
const COUNTRIES = ['USA','UK','Canada','Germany','Australia','Singapore']
const STAGES = [
  { value: 'profile_building', label: 'Just starting — building my profile' },
  { value: 'test_prep',        label: 'Preparing for GRE / IELTS' },
  { value: 'shortlisting',     label: 'Shortlisting universities' },
  { value: 'applications',     label: 'Writing applications & SOPs' },
  { value: 'visa',             label: 'Visa & documents stage' },
]

const S = {
  wrap: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 },
  card: { width: '100%', maxWidth: 520, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: 40 },
  label: { display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--muted2)', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: 7, fontFamily: 'var(--mono)' },
  input: { width: '100%', padding: '10px 14px', fontSize: 14, borderRadius: 8 },
  group: { marginBottom: 20 },
  btn: { width: '100%', background: 'var(--cyan)', color: '#080C10', border: 'none', borderRadius: 10, padding: '13px', fontWeight: 700, fontSize: 15, transition: 'opacity 0.2s' },
  grid2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 },
}

export default function Onboarding() {
  const setProfile = useStore(s => s.setProfile)
  const setActiveTab = useStore(s => s.setActiveTab)
  const [form, setForm] = useState({
    name: '', degree: 'B.Tech Computer Science',
    targetProgram: 'MS Computer Science', targetCountry: 'USA',
    gpa: '', budget: '', stage: 'profile_building',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  async function submit(e) {
    e.preventDefault()
    if (!form.name.trim()) return setError('Please enter your name.')
    setLoading(true); setError('')
    try {
      const profile = await api.createProfile(form)
      setProfile(profile)
      setActiveTab('dashboard')
    } catch (e) {
      setError(e.message)
    }
    setLoading(false)
  }

  return (
    <div style={S.wrap}>
      <div style={S.card} className="fade-up">
        <div style={{ marginBottom: 32 }}>
          <div style={{ fontWeight: 800, fontSize: 22, letterSpacing: -0.5, marginBottom: 8 }}>
            <span style={{ color: 'var(--cyan)' }}>|</span>PathwayAI
          </div>
          <div style={{ color: 'var(--muted2)', fontSize: 14, lineHeight: 1.6 }}>
            Your agentic study-abroad copilot. Set up your profile and let's build your journey together.
          </div>
        </div>

        <form onSubmit={submit}>
          <div style={S.group}>
            <label style={S.label}>Your Name</label>
            <input style={S.input} placeholder="e.g. Arjun Sharma" value={form.name} onChange={e => set('name', e.target.value)} />
          </div>

          <div style={S.group}>
            <label style={S.label}>Current Degree</label>
            <input style={S.input} placeholder="e.g. B.Tech Computer Science" value={form.degree} onChange={e => set('degree', e.target.value)} />
          </div>

          <div style={{ ...S.grid2, ...S.group }}>
            <div>
              <label style={S.label}>Target Program</label>
              <select style={S.input} value={form.targetProgram} onChange={e => set('targetProgram', e.target.value)}>
                {PROGRAMS.map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label style={S.label}>Target Country</label>
              <select style={S.input} value={form.targetCountry} onChange={e => set('targetCountry', e.target.value)}>
                {COUNTRIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div style={{ ...S.grid2, ...S.group }}>
            <div>
              <label style={S.label}>GPA (out of 10)</label>
              <input style={S.input} type="number" min="0" max="10" step="0.1" placeholder="8.2" value={form.gpa} onChange={e => set('gpa', e.target.value)} />
            </div>
            <div>
              <label style={S.label}>Budget (₹ Lakhs)</label>
              <input style={S.input} type="number" min="5" max="200" placeholder="28" value={form.budget} onChange={e => set('budget', e.target.value)} />
            </div>
          </div>

          <div style={S.group}>
            <label style={S.label}>Where are you right now?</label>
            <select style={S.input} value={form.stage} onChange={e => set('stage', e.target.value)}>
              {STAGES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
          </div>

          {error && <div style={{ color: '#FCA5A5', fontSize: 13, marginBottom: 16 }}>{error}</div>}

          <button style={{ ...S.btn, opacity: loading ? 0.6 : 1 }} disabled={loading}>
            {loading ? 'Setting up your journey…' : 'Start My Journey →'}
          </button>
        </form>
      </div>
    </div>
  )
}
