import { Router } from 'express'
import { grok, MODEL } from '../lib/grok.js'
import { aiLimiter } from '../middleware/rateLimiter.js'

const router = Router()

router.post('/generate', aiLimiter, async (req, res, next) => {
  try {
    const { name, degree, targetProgram, targetCountry, gpa, budget } = req.body
    if (!name || !targetProgram) return res.status(400).json({ error: 'name and targetProgram required' })

    const response = await grok.chat.completions.create({
      model: MODEL,
      max_tokens: 1500,
      messages: [{
        role: 'user',
        content: `You are PathwayAI, a study-abroad advisor for Indian students.
Generate a personalised study-abroad plan. Return ONLY valid JSON, no markdown, no extra text.

Student: Name=${name}, Degree=${degree || 'B.Tech'}, Target=${targetProgram} in ${targetCountry || 'USA'}, GPA=${gpa}/10, Budget=Rs${budget}L

Return exactly:
{
  "summary": "2-3 sentence personalised overview",
  "universities": [
    { "name": "...", "program": "...", "tier": "reach|target|safe", "tuitionINR": 3500000, "livingINR": 1200000, "medianSalaryINR": 10000000, "acceptanceRate": "12%", "deadline": "Jan 15, 2026", "notes": "why this fits the student" }
  ],
  "timeline": [
    { "month": "Month 1-2", "phase": "Phase name", "tasks": ["task1","task2","task3"] }
  ],
  "budgetBreakdown": { "tuitionTotal": 7000000, "livingTotal": 2400000, "miscTotal": 500000, "loanAmount": 8500000, "emiEstimate": 85000 },
  "profileTip": "one specific actionable tip",
  "loanReadinessScore": 62
}

6 universities (2 reach, 2 target, 2 safe). 6 timeline phases. All amounts as integers in INR.`
      }]
    })

    let text = response.choices[0].message.content.trim()
    text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
    const data = JSON.parse(text)
    res.json(data)
  } catch (err) { next(err) }
})

export default router
