import { Router } from 'express'
import { grok } from '../lib/grok.js'
import { MODEL } from '../lib/grok.js'

import { aiLimiter } from '../middleware/rateLimiter.js'

const router = Router()

router.post('/message', aiLimiter, async (req, res, next) => {
  try {
    const { message, history = [], profile } = req.body
    if (!message) return res.status(400).json({ error: 'message required' })

    const systemPrompt = `You are PathwayAI, a proactive agentic study-abroad copilot for Indian students.

Current student profile:
${JSON.stringify(profile || {}, null, 2)}

Your role:
- Remember everything about this student across sessions
- Give specific, actionable advice — never generic
- Keep answers concise (3-5 sentences unless asked for detail)
- Reference their actual profile (name, GRE score, target schools, budget) in every answer
- If they share new info (GRE score, admit, rejection), react appropriately
- Always end with one specific next action the student should take TODAY.`

    const messages = [
      { role: 'system', content: systemPrompt },
      ...history.slice(-20),
      { role: 'user', content: message }
    ]

    const response = await grok.chat.completions.create({
      model: MODEL,
      max_tokens: 600,
      messages,
    })

    const reply = response.choices[0].message.content
    res.json({ reply })
  } catch (err) { next(err) }
})

export default router
