import 'dotenv/config'
import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import { errorHandler } from './middleware/errorHandler.js'
import { apiLimiter } from './middleware/rateLimiter.js'
import profileRouter from './routes/profile.js'
import dreamPathRouter from './routes/dreamPath.js'
import chatRouter from './routes/chat.js'
import loanRouter from './routes/loan.js'
import taskRouter from './routes/tasks.js'

const app = express()
const PORT = process.env.PORT || 3001

app.use(helmet())
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}))
app.use(express.json({ limit: '64kb' }))
app.use('/api', apiLimiter)

app.get('/health', (_, res) => res.json({ ok: true, ts: new Date().toISOString() }))

app.use('/api/profile',   profileRouter)
app.use('/api/dreampath', dreamPathRouter)
app.use('/api/chat',      chatRouter)
app.use('/api/loan',      loanRouter)
app.use('/api/tasks',     taskRouter)

app.use(errorHandler)

app.listen(PORT, () => console.log(`PathwayAI backend → http://localhost:${PORT}`))
