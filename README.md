# PathwayAI — Full Stack App

Agentic study-abroad copilot for Indian students. Helps students go from profile building → loan disbursement with zero human intervention.

## Structure

```
pathwayai/
├── backend/      → Express API (port 3001)
└── frontend/     → React + Vite (port 5173)
```

## Quick Start

### 1. Backend
```bash
cd backend
cp .env.example .env       # Add your ANTHROPIC_API_KEY
npm install
npm run dev
```

### 2. Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Open http://localhost:5173

## Features (all working)

- **Onboarding** — Student profile creation
- **Dashboard** — Journey progress, stats overview
- **Dream Path** — AI generates 6 universities + timeline + budget + ROI
- **Tasks** — AI-generated personalised action list, checkable
- **AI Copilot** — Memory-aware chat, knows full student profile
- **Loan Score** — Live scoring with interactive sliders, GRE recording

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/profile` | Create student profile |
| PATCH | `/api/profile/:id` | Update profile |
| POST | `/api/dreampath/generate` | Generate university plan |
| POST | `/api/chat/message` | Send chat message |
| POST | `/api/loan/score` | Calculate loan score |
| POST | `/api/tasks/generate` | Generate task list |

## Production

- Replace in-memory profile store in `backend/src/routes/profile.js` with Supabase/Postgres
- Set `FRONTEND_URL` to your deployed frontend URL
- Set `NODE_ENV=production`
