# AI Resume Copilot

AI-powered resume analyser, career coach, and mock interview platform.
Backend: Node.js + Express + OpenAI | Frontend: React + Vite + Framer Motion

---

## Quick Start

### 1. Backend
```bash
cp .env.example .env
# Set OPENAI_API_KEY=sk-... in .env (optional - fallback mode works without it)
npm install
npm start
# Server → http://localhost:5000
```

### 2. Frontend (new terminal)
```bash
cd client
npm install
npm run dev
# App → http://localhost:5175
```

Vite proxies `/api/*` → `localhost:5000` automatically.

---

## Deploy to Render (free)
```bash
git init && git add . && git commit -m "init"
git remote add origin https://github.com/YOUR/repo.git && git push -u origin main
```
Render → New → Blueprint → connect repo → add `OPENAI_API_KEY` env var in server service.

---

## Features
- Resume PDF upload with drag-and-drop
- ATS scoring (keyword density, cosine similarity, section completeness, action verbs, quantification)
- AI Resume Review (strengths, weaknesses, improvements, bullet rewrites)
- Skill gap analysis
- AI Bullet Point Rewriter
- Resume rewrite suggestions
- Keyword gap chart
- Job match recommendations
- AI Career Coach chat
- Mock interview mode with per-answer feedback
- Dark / Light theme
- Fully responsive
