import rateLimit from 'express-rate-limit'

export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, max: 200,
  message: { error: 'Too many requests, try again later.' },
})

export const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, max: 30,
  message: { error: 'AI request limit reached. Please wait.' },
})
