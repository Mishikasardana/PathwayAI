import { Router } from 'express'

const router = Router()

// POST /api/loan/score
router.post('/score', (req, res) => {
  const { gre = 260, gpa = 0, admits = 0, cosign = 0, stage = 'profile_building' } = req.body

  const greScore    = Math.round(((Math.min(Math.max(+gre, 260), 340) - 260) / 80) * 30)
  const gpaScore    = Math.round((Math.min(Math.max(+gpa, 0), 10) / 10) * 25)
  const admitScore  = Math.min(Math.round(+admits) * 5, 25)
  const cosignScore = Math.min(Math.round(+cosign), 2) * 10
  const total       = Math.min(greScore + gpaScore + admitScore + cosignScore, 100)

  const verdict = total < 40 ? 'low' : total < 70 ? 'moderate' : 'high'
  const verdictText = {
    low:      'Build your profile further — improve GRE and secure a strong co-signer.',
    moderate: 'On track. An admit from a ranked university will push you to loan-ready.',
    high:     'Loan-ready! NBFC pre-qualification can be initiated now.',
  }[verdict]

  res.json({ total, greScore, gpaScore, admitScore, cosignScore, verdict, verdictText })
})

export default router
