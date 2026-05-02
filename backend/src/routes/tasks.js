import { Router } from 'express'
import { grok, MODEL } from '../lib/grok.js'
import { aiLimiter } from '../middleware/rateLimiter.js'

const router = Router()

router.post('/generate', aiLimiter, async (req, res, next) => {
  try {
    const { profile } = req.body

    const response = await grok.chat.completions.create({
      model: MODEL,
      max_tokens: 800,
      messages: [{
        role: 'user',
        content: `You are PathwayAI. Generate current action tasks for this student.
Return ONLY valid JSON, no markdown.

Profile: ${JSON.stringify(profile)}

Return:
{
  "tasks": [
    {
      "id": "t1",
      "title": "Task title",
      "description": "Specific actionable description",
      "priority": "high|medium|low",
      "category": "test_prep|applications|documents|visa|loan|profile",
      "dueDate": "YYYY-MM-DD or null",
      "done": false
    }
  ]
}

Generate 6-8 tasks specific to stage=${profile?.stage || 'profile_building'}, program=${profile?.targetProgram}, country=${profile?.targetCountry}.`
      }]
    })

    let text = response.choices[0].message.content.trim()
    text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
    const data = JSON.parse(text)
    res.json(data)
  } catch (err) { next(err) }
})

export default router
