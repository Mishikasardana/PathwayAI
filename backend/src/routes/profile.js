import { Router } from 'express'
import { v4 as uuid } from 'uuid'

const router = Router()

// In-memory store — replace with Supabase/Postgres in production
const profiles = new Map()

// GET /api/profile/:id
router.get('/:id', (req, res) => {
  const profile = profiles.get(req.params.id)
  if (!profile) return res.status(404).json({ error: 'Profile not found' })
  res.json(profile)
})

// POST /api/profile  — create
router.post('/', (req, res) => {
  const { name, degree, targetProgram, targetCountry, gpa, budget, greScore, stage } = req.body
  if (!name || !targetProgram) return res.status(400).json({ error: 'name and targetProgram required' })

  const id = uuid()
  const profile = {
    id, name, degree, targetProgram, targetCountry: targetCountry || 'USA',
    gpa: parseFloat(gpa) || 0,
    budget: parseFloat(budget) || 25,
    greScore: greScore || null,
    stage: stage || 'profile_building',
    loanScore: 0,
    tasks: [],
    universities: [],
    chatHistory: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  profiles.set(id, profile)
  res.status(201).json(profile)
})

// PATCH /api/profile/:id — update fields
router.patch('/:id', (req, res) => {
  const profile = profiles.get(req.params.id)
  if (!profile) return res.status(404).json({ error: 'Profile not found' })

  const allowed = ['name','degree','targetProgram','targetCountry','gpa','budget','greScore','stage','loanScore','tasks','universities','chatHistory']
  for (const key of allowed) {
    if (req.body[key] !== undefined) profile[key] = req.body[key]
  }
  profile.updatedAt = new Date().toISOString()
  profiles.set(profile.id, profile)
  res.json(profile)
})

export default router
