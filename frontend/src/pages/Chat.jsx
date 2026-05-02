import React, { useState, useRef, useEffect } from 'react'
import { useStore } from '../store/useStore'
import { api } from '../api/client'

export default function Chat() {
  const { profile, chatHistory, addChatMessage, clearChat } = useStore()
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatHistory, loading])

  async function send() {
    const msg = input.trim()
    if (!msg || loading) return
    setInput('')
    addChatMessage({ role: 'user', content: msg })
    setLoading(true)

    try {
      const { reply } = await api.sendMessage({
        message: msg,
        history: chatHistory.slice(-20),
        profile,
      })
      addChatMessage({ role: 'assistant', content: reply })
    } catch (e) {
      addChatMessage({ role: 'assistant', content: `Error: ${e.message}` })
    }
    setLoading(false)
  }

  const QUICK = [
    'What should I do this week?',
    'Which universities should I shortlist?',
    'How can I improve my loan readiness?',
    'Help me plan my SOP',
  ]

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', padding: 32, paddingBottom: 0 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, flexShrink: 0 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: -0.5, marginBottom: 4 }}>AI Copilot</h1>
          <p style={{ color: 'var(--muted2)', fontSize: 13 }}>
            Remembers everything about your journey · Powered by Claude
          </p>
        </div>
        {chatHistory.length > 0 && (
          <button onClick={clearChat} style={{
            background: 'transparent', border: '1px solid var(--border)', borderRadius: 6,
            color: 'var(--muted)', padding: '6px 12px', fontSize: 12,
          }}>
            Clear
          </button>
        )}
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', marginBottom: 12 }}>
        {chatHistory.length === 0 && (
          <div style={{ paddingBottom: 20 }}>
            <div style={{
              background: 'var(--card)', border: '1px solid var(--border)',
              borderRadius: 12, padding: 20, marginBottom: 20,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--violet), var(--cyan))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, fontWeight: 800, color: 'white',
                }}>P</div>
                <span style={{ fontWeight: 700, fontSize: 14 }}>PathwayAI</span>
                <span style={{ fontSize: 11, color: 'var(--cyan)', fontFamily: 'var(--mono)' }}>● online</span>
              </div>
              <p style={{ fontSize: 14, color: 'var(--muted2)', lineHeight: 1.7 }}>
                Hey {profile?.name?.split(' ')[0]}! I know your full profile — {profile?.targetProgram} in {profile?.targetCountry}, GPA {profile?.gpa}, budget ₹{profile?.budget}L.
                I'll remember everything across our sessions. What's on your mind?
              </p>
            </div>

            {/* Quick prompts */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {QUICK.map(q => (
                <button key={q} onClick={() => { setInput(q) }} style={{
                  background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 8,
                  padding: '10px 14px', textAlign: 'left', fontSize: 13, color: 'var(--muted2)',
                  transition: 'all 0.15s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border2)'; e.currentTarget.style.color = 'var(--text)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--muted2)' }}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {chatHistory.map((m, i) => (
          <div key={i} style={{
            display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start',
            marginBottom: 12,
          }}>
            {m.role === 'assistant' && (
              <div style={{
                width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                background: 'linear-gradient(135deg, var(--violet), var(--cyan))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 800, color: 'white', marginRight: 10, marginTop: 2,
              }}>P</div>
            )}
            <div style={{
              maxWidth: '72%', padding: '12px 16px', borderRadius: 12, fontSize: 14, lineHeight: 1.7,
              background: m.role === 'user' ? 'var(--violet)' : 'var(--card)',
              color: 'var(--text)',
              borderBottomRightRadius: m.role === 'user' ? 4 : 12,
              borderBottomLeftRadius: m.role === 'assistant' ? 4 : 12,
              whiteSpace: 'pre-wrap',
            }}>
              {m.content}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 12 }}>
            <div style={{
              width: 28, height: 28, borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--violet), var(--cyan))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 11, fontWeight: 800, color: 'white',
            }}>P</div>
            <div style={{ background: 'var(--card)', borderRadius: 12, borderBottomLeftRadius: 4, padding: '14px 18px', fontSize: 14, color: 'var(--muted)' }}>
              Thinking<span className="cursor" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{
        borderTop: '1px solid var(--border)', paddingTop: 16, paddingBottom: 24,
        display: 'flex', gap: 10, flexShrink: 0,
      }}>
        <textarea
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }}
          placeholder="Ask anything about your journey… (Enter to send)"
          rows={2}
          style={{ flex: 1, padding: '10px 14px', resize: 'none', fontSize: 14, lineHeight: 1.5, borderRadius: 10 }}
        />
        <button onClick={send} disabled={loading || !input.trim()} style={{
          background: 'var(--cyan)', color: 'var(--bg)', border: 'none', borderRadius: 10,
          padding: '0 18px', fontWeight: 700, fontSize: 13, opacity: (loading || !input.trim()) ? 0.5 : 1,
          alignSelf: 'stretch',
        }}>
          Send
        </button>
      </div>
    </div>
  )
}
