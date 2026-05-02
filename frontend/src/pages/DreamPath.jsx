import React, { useState } from 'react'
import { useStore } from '../store/useStore'
import { api } from '../api/client'

const fmt = (n) => n ? '₹' + (n / 100000).toFixed(1) + 'L' : '—'

export default function DreamPath() {
  const { profile, dreamPath, setDreamPath } = useStore()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function generate() {
    setLoading(true); setError('')
    try {
      const dp = await api.generateDreamPath({
        name: profile.name, degree: profile.degree,
        targetProgram: profile.targetProgram, targetCountry: profile.targetCountry,
        gpa: profile.gpa, budget: profile.budget,
      })
      setDreamPath(dp)
    } catch (e) {
      setError(e.message)
    }
    setLoading(false)
  }

  return (
    <div style={{ padding: 32 }} className="fade-up">
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: -0.5, marginBottom: 6 }}>Dream Path</h1>
        <p style={{ color: 'var(--muted2)', fontSize: 14 }}>
          Your personalised university plan — AI-generated for {profile?.name}, {profile?.targetProgram} in {profile?.targetCountry}.
        </p>
      </div>

      {!dreamPath && !loading && (
        <div style={{ background: 'var(--card)', border: '1px dashed var(--border2)', borderRadius: 12, padding: 48, textAlign: 'center' }}>
          <div style={{ fontSize: 32, marginBottom: 12 }}>✦</div>
          <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 8 }}>Generate Your Dream Path</div>
          <div style={{ color: 'var(--muted2)', fontSize: 14, marginBottom: 24, maxWidth: 380, margin: '0 auto 24px' }}>
            Get a personalised list of 6 universities (reach, target, safe), a month-by-month plan, budget breakdown, and ROI projections.
          </div>
          {error && <div style={{ color: '#FCA5A5', fontSize: 13, marginBottom: 16 }}>{error}</div>}
          <button onClick={generate} style={{
            background: 'var(--cyan)', color: 'var(--bg)', border: 'none', borderRadius: 8,
            padding: '12px 28px', fontWeight: 700, fontSize: 14,
          }}>
            ✦ Generate My Dream Path
          </button>
        </div>
      )}

      {loading && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[180, 120, 240, 160].map((h, i) => (
            <div key={i} className="skeleton" style={{ height: h }} />
          ))}
          <div style={{ textAlign: 'center', color: 'var(--muted2)', fontSize: 13, marginTop: 8 }}>
            PathwayAI is analysing your profile…
          </div>
        </div>
      )}

      {dreamPath && !loading && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Summary */}
          <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: 24 }}>
            <div style={{ fontSize: 11, color: 'var(--cyan)', fontFamily: 'var(--mono)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>AI Summary</div>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: 'var(--muted2)' }}>{dreamPath.summary}</p>
            <div style={{ marginTop: 14, padding: '10px 14px', background: 'rgba(124,92,240,0.1)', border: '1px solid rgba(124,92,240,0.2)', borderRadius: 8 }}>
              <span style={{ fontSize: 12, color: 'var(--muted)', marginRight: 8 }}>💡 Profile Tip:</span>
              <span style={{ fontSize: 13, color: 'var(--muted2)' }}>{dreamPath.profileTip}</span>
            </div>
          </div>

          {/* Universities */}
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>6 Target Universities</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {dreamPath.universities?.map((u, i) => (
                <div key={i} style={{
                  background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 10,
                  padding: '16px 20px', display: 'grid', gridTemplateColumns: '1fr auto', gap: 16, alignItems: 'start',
                }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                      <span style={{ fontWeight: 700, fontSize: 15 }}>{u.name}</span>
                      <span className={`tag tag-${u.tier}`}>{u.tier}</span>
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--muted2)', marginBottom: 6 }}>{u.program}</div>
                    <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>{u.notes}</div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: 13, color: 'var(--text)', marginBottom: 3 }}>
                      {fmt(u.tuitionINR)}<span style={{ color: 'var(--muted)', fontSize: 11 }}>/yr tuition</span>
                    </div>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: 13, color: 'var(--cyan)', marginBottom: 3 }}>
                      {fmt(u.medianSalaryINR)}<span style={{ color: 'var(--muted)', fontSize: 11 }}>/yr salary</span>
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--muted)' }}>Deadline: {u.deadline}</div>
                    <div style={{ fontSize: 11, color: 'var(--muted)' }}>Acceptance: {u.acceptanceRate}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Budget */}
          {dreamPath.budgetBreakdown && (
            <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: 24 }}>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>Budget Breakdown</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 16 }}>
                {[
                  ['Tuition (Total)', fmt(dreamPath.budgetBreakdown.tuitionTotal)],
                  ['Living (Total)',  fmt(dreamPath.budgetBreakdown.livingTotal)],
                  ['Misc',           fmt(dreamPath.budgetBreakdown.miscTotal)],
                ].map(([l, v]) => (
                  <div key={l} style={{ padding: '14px 16px', background: 'var(--surface)', borderRadius: 8 }}>
                    <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 6, fontFamily: 'var(--mono)', textTransform: 'uppercase' }}>{l}</div>
                    <div style={{ fontWeight: 700, fontSize: 20, fontFamily: 'var(--mono)' }}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div style={{ padding: '14px 16px', background: 'rgba(0,229,192,0.06)', border: '1px solid rgba(0,229,192,0.15)', borderRadius: 8 }}>
                  <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 6, fontFamily: 'var(--mono)', textTransform: 'uppercase' }}>Estimated Loan</div>
                  <div style={{ fontWeight: 700, fontSize: 20, color: 'var(--cyan)', fontFamily: 'var(--mono)' }}>{fmt(dreamPath.budgetBreakdown.loanAmount)}</div>
                </div>
                <div style={{ padding: '14px 16px', background: 'rgba(0,229,192,0.06)', border: '1px solid rgba(0,229,192,0.15)', borderRadius: 8 }}>
                  <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 6, fontFamily: 'var(--mono)', textTransform: 'uppercase' }}>Est. EMI</div>
                  <div style={{ fontWeight: 700, fontSize: 20, color: 'var(--cyan)', fontFamily: 'var(--mono)' }}>₹{dreamPath.budgetBreakdown.emiEstimate?.toLocaleString('en-IN')}/mo</div>
                </div>
              </div>
            </div>
          )}

          {/* Timeline */}
          {dreamPath.timeline && (
            <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: 24 }}>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>Month-by-Month Plan</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {dreamPath.timeline.map((t, i) => (
                  <div key={i} style={{ display: 'flex', gap: 16 }}>
                    <div style={{ flexShrink: 0, width: 80 }}>
                      <div style={{ fontSize: 11, color: 'var(--cyan)', fontFamily: 'var(--mono)', fontWeight: 600 }}>{t.month}</div>
                    </div>
                    <div style={{ flex: 1, paddingLeft: 16, borderLeft: '1px solid var(--border)' }}>
                      <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 6 }}>{t.phase}</div>
                      <ul style={{ listStyle: 'none' }}>
                        {t.tasks?.map((task, j) => (
                          <li key={j} style={{ fontSize: 12, color: 'var(--muted2)', marginBottom: 3, display: 'flex', gap: 6 }}>
                            <span style={{ color: 'var(--cyan)', flexShrink: 0 }}>→</span> {task}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <button onClick={generate} style={{
            background: 'transparent', border: '1px solid var(--border2)', borderRadius: 8,
            color: 'var(--muted2)', padding: '10px', fontSize: 13,
          }}>
            ↻ Regenerate Plan
          </button>
        </div>
      )}
    </div>
  )
}
