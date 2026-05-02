import React, { useState, useEffect } from 'react'
import { useStore } from '../store/useStore'
import { api } from '../api/client'

const COSIGN_LABELS = ['None', 'Medium', 'Strong']

export default function LoanScore() {
  const { profile, loanScore, setLoanScore, updateProfile } = useStore()

  const [inputs, setInputs] = useState({
    gre: profile?.greScore || 260,
    gpa: profile?.gpa || 0,
    admits: 0,
    cosign: 1,
  })
  const [score, setScore] = useState(loanScore)
  const [loading, setLoading] = useState(false)
  const [greInput, setGreInput] = useState(profile?.greScore || '')

  function set(k, v) { setInputs(i => ({ ...i, [k]: v })) }

  useEffect(() => {
    const t = setTimeout(async () => {
      setLoading(true)
      try {
        const s = await api.calcLoanScore(inputs)
        setScore(s)
        setLoanScore(s)
      } catch(e) {}
      setLoading(false)
    }, 400)
    return () => clearTimeout(t)
  }, [inputs])

  async function saveGRE() {
    const g = parseInt(greInput)
    if (!g || g < 260 || g > 340) return
    set('gre', g)
    updateProfile({ greScore: g })
    await api.updateProfile?.(profile?.id, { greScore: g }).catch(() => {})
  }

  const CIRCUMFERENCE = 2 * Math.PI * 54
  const dashOffset = score ? CIRCUMFERENCE - (CIRCUMFERENCE * score.total / 100) : CIRCUMFERENCE

  const factors = score ? [
    { label: 'GRE Score',    val: score.greScore,    max: 30, color: '#00E5C0' },
    { label: 'GPA',          val: score.gpaScore,    max: 25, color: '#7C5CF0' },
    { label: 'Admits',       val: score.admitScore,  max: 25, color: '#F59E0B' },
    { label: 'Co-signer',    val: score.cosignScore, max: 20, color: '#EC4899' },
  ] : []

  return (
    <div style={{ padding: 32 }} className="fade-up">
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: -0.5, marginBottom: 6 }}>Loan Readiness Score</h1>
        <p style={{ color: 'var(--muted2)', fontSize: 14 }}>
          Live creditworthiness signal — updated as your journey progresses.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>

        {/* Score Ring */}
        <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: 28 }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
            <div style={{ position: 'relative', width: 140, height: 140 }}>
              <svg width="140" height="140" viewBox="0 0 140 140">
                <defs>
                  <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#7C5CF0" />
                    <stop offset="100%" stopColor="#00E5C0" />
                  </linearGradient>
                </defs>
                <circle cx="70" cy="70" r="54" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12"/>
                <circle cx="70" cy="70" r="54" fill="none" stroke="url(#arcGrad)" strokeWidth="12"
                  strokeLinecap="round" strokeDasharray={CIRCUMFERENCE}
                  strokeDashoffset={dashOffset} transform="rotate(-90 70 70)"
                  style={{ transition: 'stroke-dashoffset 0.6s ease' }}
                />
              </svg>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 32, fontWeight: 700, color: 'var(--cyan)', lineHeight: 1 }}>
                  {loading ? '…' : (score?.total ?? 0)}
                </div>
                <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--mono)' }}>/100</div>
              </div>
            </div>
          </div>

          {/* Factor bars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {factors.map(f => (
              <div key={f.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, fontSize: 12 }}>
                  <span style={{ color: 'var(--muted2)' }}>{f.label}</span>
                  <span style={{ fontFamily: 'var(--mono)', color: f.color }}>{f.val}/{f.max}</span>
                </div>
                <div style={{ height: 5, background: 'var(--border)', borderRadius: 3 }}>
                  <div style={{
                    height: 5, borderRadius: 3, background: f.color,
                    width: `${(f.val / f.max) * 100}%`, transition: 'width 0.5s ease',
                  }} />
                </div>
              </div>
            ))}
          </div>

          {/* Verdict */}
          {score && (
            <div style={{
              marginTop: 20, padding: '12px 14px', borderRadius: 8,
              background: score.verdict === 'high' ? 'rgba(0,229,192,0.08)' : score.verdict === 'moderate' ? 'rgba(245,158,11,0.08)' : 'rgba(239,68,68,0.08)',
              border: `1px solid ${score.verdict === 'high' ? 'rgba(0,229,192,0.2)' : score.verdict === 'moderate' ? 'rgba(245,158,11,0.2)' : 'rgba(239,68,68,0.2)'}`,
              fontSize: 13, lineHeight: 1.6,
              color: score.verdict === 'high' ? 'var(--cyan)' : score.verdict === 'moderate' ? '#FCD34D' : '#FCA5A5',
            }}>
              {score.verdictText}
            </div>
          )}
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* GRE input */}
          <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
            <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--mono)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>Record GRE Score</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="number" min={260} max={340}
                placeholder="260 – 340"
                value={greInput}
                onChange={e => setGreInput(e.target.value)}
                style={{ flex: 1, padding: '9px 12px', fontSize: 14, borderRadius: 8 }}
              />
              <button onClick={saveGRE} style={{
                background: 'var(--cyan)', color: 'var(--bg)', border: 'none', borderRadius: 8,
                padding: '9px 16px', fontWeight: 700, fontSize: 13,
              }}>Save</button>
            </div>
            {profile?.greScore && (
              <div style={{ fontSize: 12, color: 'var(--cyan)', marginTop: 8, fontFamily: 'var(--mono)' }}>
                ✓ Recorded: {profile.greScore}
              </div>
            )}
          </div>

          {/* Sliders */}
          {[
            { key: 'gre', label: 'GRE Score', min: 260, max: 340, step: 1, display: v => v, sub: '260 → 340' },
            { key: 'gpa', label: 'GPA', min: 0, max: 10, step: 0.1, display: v => v.toFixed(1), sub: '0 → 10' },
            { key: 'admits', label: 'Admits Received', min: 0, max: 8, step: 1, display: v => v, sub: '0 → 8' },
          ].map(s => (
            <div key={s.key} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{s.label}</span>
                <span style={{ fontFamily: 'var(--mono)', fontSize: 13, color: 'var(--cyan)' }}>{s.display(inputs[s.key])}</span>
              </div>
              <input type="range" min={s.min} max={s.max} step={s.step}
                value={inputs[s.key]} onChange={e => set(s.key, parseFloat(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--cyan)', cursor: 'pointer' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--muted)', marginTop: 4, fontFamily: 'var(--mono)' }}>
                <span>{s.min}</span><span>{s.max}</span>
              </div>
            </div>
          ))}

          {/* Co-signer */}
          <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              <span style={{ fontSize: 13, fontWeight: 600 }}>Co-signer Strength</span>
              <span style={{ fontFamily: 'var(--mono)', fontSize: 13, color: 'var(--cyan)' }}>{COSIGN_LABELS[inputs.cosign]}</span>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {COSIGN_LABELS.map((l, i) => (
                <button key={l} onClick={() => set('cosign', i)} style={{
                  flex: 1, padding: '8px', borderRadius: 6, border: '1px solid',
                  borderColor: inputs.cosign === i ? 'var(--cyan)' : 'var(--border)',
                  background: inputs.cosign === i ? 'var(--cyan-dim)' : 'transparent',
                  color: inputs.cosign === i ? 'var(--cyan)' : 'var(--muted2)',
                  fontSize: 12, fontWeight: 600,
                }}>
                  {l}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
