const BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001'

async function req(method, path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!res.ok) {
    const e = await res.json().catch(() => ({}))
    throw new Error(e.error || `HTTP ${res.status}`)
  }
  return res.json()
}

export const api = {
  // Profile
  createProfile: (data) => req('POST', '/api/profile', data),
  getProfile:    (id)   => req('GET',  `/api/profile/${id}`),
  updateProfile: (id, data) => req('PATCH', `/api/profile/${id}`, data),

  // Dream Path
  generateDreamPath: (data) => req('POST', '/api/dreampath/generate', data),

  // Chat
  sendMessage: (data) => req('POST', '/api/chat/message', data),

  // Loan
  calcLoanScore: (data) => req('POST', '/api/loan/score', data),

  // Tasks
  generateTasks: (data) => req('POST', '/api/tasks/generate', data),
}
