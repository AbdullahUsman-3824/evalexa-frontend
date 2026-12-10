**Hyrvanta Frontend**

### AI-Powered Recruitment Platform

> Hire smarter. Hire faster.

**Live Application** → [hyrvanta.vercel.app](https://hyrvanta.vercel.app)  
**Backend API** → [hyrvanta-backend.vercel.app](https://hyrvanta-backend.vercel.app)

---

### What is Hyrvanta?

Hyrvanta is a modern, AI-driven recruitment platform designed to remove the friction from hiring.  
It automates resume screening, intelligently ranks candidates, and runs structured AI interviews — so recruiters can focus on people instead of paperwork.

The frontend is a polished Next.js application that delivers three distinct experiences:

- **Recruiters** — Powerful dashboard to post jobs, manage pipelines, and review AI-ranked candidates
- **Candidates** — Clean job discovery, easy applications, and seamless AI interview experience
- **Public visitors** — Browse open roles and companies without creating an account

---

### Core Capabilities

| Feature                    | Description                                                                         |
| -------------------------- | ----------------------------------------------------------------------------------- |
| **AI Resume Screening**    | Automatically parse and analyze thousands of resumes in seconds                     |
| **Smart Ranking**          | Match-score based ranking using skills, experience, and job fit                     |
| **AI Interviews**          | Secure video/text interviews with intelligent questions, transcription & evaluation |
| **Public Job Marketplace** | Discover companies and open roles without signing in                                |
| **Recruiter Dashboard**    | Full pipeline visibility, shortlisting, and interview management                    |
| **Candidate Portal**       | Track applications, manage interview invites, and view status                       |

---

### Technology Stack

**Frontend**

- Next.js 16 (App Router) + TypeScript
- React 19
- Tailwind CSS 4 + shadcn/ui + Radix UI
- Redux Toolkit
- Framer Motion
- Recharts
- Axios
- Deployed on Vercel

**Architecture Overview**

```
┌─────────────────────┐
│   Next.js Frontend  │
└──────────┬──────────┘
           │
┌──────────▼──────────┐
│   NestJS Backend    │
└──────────┬──────────┘
           │
     ┌─────┴─────┬────────────┬──────────────┐
     ▼           ▼            ▼              ▼
 PostgreSQL   Supabase    Upstash QStash   FastAPI
 (Prisma)     Storage     (Scheduling)     AI Service
                                               │
                                               ▼
                                            Groq (openai/gpt-oss-120b)
```

---

### External Services

| Service                        | Role                                                                                            |
| ------------------------------ | ----------------------------------------------------------------------------------------------- |
| **Supabase**                   | Secure storage for resumes, logos, and interview media                                          |
| **Upstash QStash**             | Serverless scheduling (job deadline auto-close and delayed tasks)                               |
| **FastAPI AI Service**         | Dedicated AI microservice for parsing, ranking, question generation, transcription & evaluation |
| **Groq (openai/gpt-oss-120b)** | LLM powering intelligent ranking explanations, interview questions, and evaluation insights     |
| **PostgreSQL + Prisma**        | Primary relational database                                                                     |
| **Redis + BullMQ**             | Background processing queues for the AI pipeline                                                |
| **Nodemailer**                 | Transactional emails (invites, verification, notifications)                                     |

---

### User Journeys

**For Recruiters**

1. Create account → Set up company
2. Post a job with required skills and AI configuration
3. Receive applications → AI automatically screens & ranks
4. Review top matches → Send AI interview invites
5. Get structured evaluation reports

**For Candidates**

1. Browse public jobs or receive an invite
2. Apply with resume
3. Complete secure AI interview (camera + mic, anti-cheat monitoring)
4. Track application status in real time

---

### Project Structure

```
app/
├── (auth)/           → Login, Signup, Email verification
├── (public)/         → Public job & company discovery
├── candidate/        → Candidate dashboard & interviews
├── recruiter/        → Recruiter dashboard & management
├── company-setup/    → Onboarding for new companies
└── interview/        → Secure AI interview rooms

components/           → UI + feature components
services/             → API service layer
lib/                  → API client, helpers, interview utilities
store/                → Redux store
```

---

### Local Development

```bash
npm install
npm run dev
```

Open → [http://localhost:3000](http://localhost:3000)

> Requires the backend and (optionally) the FastAPI AI service to be running for full functionality. Mock interview modes are available for frontend testing.

---

**Hyrvanta**  
Built to make hiring faster, fairer, and smarter.
