# Postiq — Full Developer Documentation

> Written for the founder/owner of Postiq. Beginner-friendly, professionally organized.
> Last updated: April 2026

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [File & Folder Structure](#3-file--folder-structure)
4. [Features Built So Far](#4-features-built-so-far)
5. [Backend Flow — How It All Works](#5-backend-flow--how-it-all-works)
6. [Database Structure (Firestore)](#6-database-structure-firestore)
7. [Environment Variables & Secrets](#7-environment-variables--secrets)
8. [API Endpoints Reference](#8-api-endpoints-reference)
9. [AI Smart Routing Table](#9-ai-smart-routing-table)
10. [Testing Guide](#10-testing-guide)
11. [Recommended Next Steps (Roadmap)](#11-recommended-next-steps-roadmap)

---

## 1. Project Overview

**What is Postiq?**

Postiq is a smart AI-powered job discovery and LinkedIn writing assistant platform built for professionals — founders, job seekers, marketers, and students. The platform currently has two major pillars:

### Pillar 1 — LinkedIn Writing Assistant ("ReWrite")
Helps users transform rough, unpolished LinkedIn post drafts into high-performing, viral-ready content. Users paste their rough idea, select their persona (Founder / Job Seeker / Marketer / Student) and get back 3 polished variations: Most Engaging, Most Professional, Most Concise.

### Pillar 2 — AI Job Discovery Engine
Automatically scrapes job listings from LinkedIn, Indeed, and Naukri. Every new job is scored by Gemini AI against a candidate profile (0–100 match score). If the score is 80 or above, an instant Telegram alert is sent to the user with full job details and the reason it's a good match.

### Core User Workflow (Job Discovery)
```
You trigger a job scan (via API or scheduled call)
  → System scrapes LinkedIn + Indeed + Naukri
  → Each new job is saved to Firestore
  → Gemini AI scores the job against your profile
  → If score >= 80: Telegram alert fires instantly
  → You get a Telegram message with title, company, score, and why it matches
```

---

## 2. Tech Stack

| Technology | What It Is | Why It's Used |
|---|---|---|
| **React** | Frontend JavaScript framework | Builds the user interface (UI) |
| **TypeScript** | A stricter version of JavaScript | Catches bugs before they happen; used on both frontend and backend |
| **Express.js** | Backend web server | Handles all API requests from the frontend |
| **Vite** | Frontend build tool | Makes the frontend fast to develop and build |
| **Firebase Firestore** | Cloud database by Google | Stores job listings, match scores, and future user data |
| **Google Gemini API** | Google's AI (like ChatGPT) | Rewrites LinkedIn posts + scores job matches |
| **Telegram Bot API** | Messaging API | Sends instant alerts when a high-match job is found |
| **Axios** | HTTP request library | Makes web requests (to scrapers, Telegram, etc.) |
| **Cheerio** | HTML parser | Reads and extracts job data from scraped web pages |
| **Tailwind CSS** | CSS styling framework | Makes the UI look great with minimal code |
| **Framer Motion** | Animation library | Smooth animations on the frontend |
| **Wouter** | Routing library | Handles page navigation in the React app |
| **Drizzle ORM** | Database toolkit | Manages database schema and types (ready for PostgreSQL) |
| **Zod** | Data validation | Validates data shapes on the backend |

---

## 3. File & Folder Structure

```
postiq/
├── client/                     ← Everything the user sees (frontend)
│   └── src/
│       ├── pages/
│       │   └── Home.tsx        ← Main page: LinkedIn rewriter UI + routing table
│       ├── components/ui/      ← Reusable UI buttons, inputs, modals
│       ├── App.tsx             ← Root of the React app, page routing
│       └── index.css           ← Global styles
│
├── server/                     ← Everything that runs on the server (backend)
│   ├── index.ts                ← App entry point. Starts the server, runs startup checks
│   ├── routes.ts               ← Defines all API endpoints (/api/...)
│   ├── firebase.ts             ← Connects to Firebase Firestore database
│   ├── gemini.ts               ← Connects to Google Gemini AI API
│   ├── ai_router.ts            ← Smart AI routing: sends tasks to Flash or Pro model
│   ├── telegram.ts             ← Sends messages via Telegram bot
│   ├── alerts.ts               ← Builds and sends job alert messages to Telegram
│   ├── jobMatcher.ts           ← AI job scoring engine (0–100 match score)
│   ├── logger.ts               ← Shared logging utility for clean server logs
│   └── scrapers/
│       ├── index.ts            ← Orchestrates all scrapers; saves to Firestore
│       ├── linkedin.ts         ← Scrapes LinkedIn job listings
│       ├── indeed.ts           ← Scrapes Indeed job listings
│       └── naukri.ts           ← Scrapes Naukri job listings
│
├── shared/
│   └── schema.ts               ← Shared data types used by both frontend and backend
│
├── scripts/
│   └── post-merge.sh           ← Runs after every code merge (installs dependencies)
│
├── package.json                ← Lists all dependencies and run commands
└── PROJECT_DOCUMENTATION.md   ← This file
```

### File-by-File Explanation

#### `server/index.ts` — The App Entry Point
This is where the server starts. When you run `npm run dev`, this file:
- Connects to Firebase
- Confirms Gemini is ready
- Sets up all the API routes
- Starts listening on port 5000 for requests

#### `server/routes.ts` — API Routes
Defines what happens when different URLs are called. Think of this as the "menu" of what the backend can do. Every `/api/...` URL is defined here.

#### `server/firebase.ts` — Database Connection
Connects your app to Firebase Firestore (your cloud database). Reads your Firebase credentials from secrets and establishes a connection to the `postiq-db` database in the `postiq-01` project.

#### `server/gemini.ts` — AI Connection
Connects to Google Gemini AI using your API key. Exports a single function `generateWithGemini(prompt, model)` that any other file can call to get an AI response.

#### `server/ai_router.ts` — Smart AI Routing
This is the "traffic controller" for AI tasks. Instead of calling Gemini directly, all AI tasks go through here. It decides which model to use based on the task type:
- Fast/cheap tasks (rephrase, hook, format) → Flash model
- Complex tasks (resume match, career advice) → Pro model
- If any model fails → automatic fallback model

#### `server/telegram.ts` — Telegram Messenger
Sends a text message to your Telegram bot. Simple: give it a message string, it sends it.

#### `server/alerts.ts` — Job Alert Formatter
Takes a job object, formats it into a beautiful Telegram message (with emojis, match score, reason), and sends it. Only fires if the job's match score is 80 or above.

#### `server/jobMatcher.ts` — AI Match Scorer
The brain of the job discovery system. Sends a candidate profile + job description to Gemini and asks it to score the match across 5 dimensions. Returns a final score (0–100) and a human-readable reason.

#### `server/logger.ts` — Logging Utility
A small helper that formats server log messages with timestamps. Used by all server files to keep logs clean and consistent.

#### `server/scrapers/linkedin.ts`, `indeed.ts`, `naukri.ts`
Each file fetches the HTML from its respective job site for a given keyword, then extracts job titles, companies, locations, and links from the page.

#### `server/scrapers/index.ts` — Scraper Orchestrator
Runs all 3 scrapers in parallel, deduplicates results (removes duplicates using a unique hash), saves each job to Firestore, scores it with AI, and fires a Telegram alert if the score qualifies.

---

## 4. Features Built So Far

### ✅ LinkedIn Writing Assistant (Frontend)
- User pastes a rough LinkedIn draft
- Selects persona: Founder, Job Seeker, Marketer, or Student
- Chooses tone style
- Gets 3 AI-rewritten versions: Most Engaging / Most Professional / Most Concise
- Copy-to-clipboard button on each variation
- Usage tracker with freemium limit (3 free rewrites, upgrade prompt after)
- Upgrade to Pro modal with 7-day trial CTA
- Animated loading steps while AI generates

### ✅ Firebase Firestore Integration
- Fully connected to project `postiq-01`, database `postiq-db`
- Handles both new document writes (full save) and updates (timestamp only)
- Private key parsing handles both escaped (`\n`) and real newline formats

### ✅ Gemini AI Integration
- Model: `gemini-3.1-flash-lite-preview` (default, fast)
- Pro model: `gemini-3.1-pro-preview` (for complex tasks)
- Fallback model: `gemini-3-flash-preview` (if primary fails)
- Startup validation confirms the API key is working

### ✅ Smart AI Routing (`ai_router.ts`)
- All AI calls go through a central router
- Automatically picks the right model based on the task
- Falls back gracefully if a model is overloaded or unavailable
- Logs which model handled each request

### ✅ Telegram Bot Integration
- Sends formatted alert messages to your Telegram chat
- Used for job alerts and system notifications
- `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` configured as secrets

### ✅ Job Scraping Engine
- Scrapes LinkedIn, Indeed, and Naukri simultaneously
- Deduplicates jobs using SHA-256 hash of title + company + link
- Filters out jobs missing title, company, or link
- Saves to Firestore `jobs` collection
- Existing jobs get `updatedAt` timestamp refreshed (not duplicated)

### ✅ AI Job Match Scoring
- Every new job is scored against a candidate profile by Gemini
- Scoring formula (weighted):
  - Skill Match: 40%
  - Experience Match: 25%
  - Role Alignment: 15%
  - Location Fit: 10%
  - Seniority Fit: 10%
- Labels: Excellent (≥90), High (≥80), Moderate (≥65), Low (<65)
- Score, label, and reason saved back to Firestore

### ✅ Smart Telegram Job Alerts
- Fires only when match score ≥ 80
- Message includes: job title, company, location, source, score %, label, reason, apply link
- Non-blocking: scoring failure never prevents a job from being saved

### ✅ Post-Merge Auto Setup
- `scripts/post-merge.sh` runs `npm install` automatically after every code merge
- Configured with 2-minute timeout

### ✅ Smart Routing Info Table (Frontend)
- Visible in the app showing which Gemini model handles each feature
- Flash vs Pro badges, fallback model noted

---

## 5. Backend Flow — How It All Works

### Flow 1: Job Scan
```
GET /api/jobs/scan?keyword=react+developer
  │
  ├─ scrapeAllJobs("react developer")
  │    ├─ scrapeLinkedIn()  ─┐
  │    ├─ scrapeIndeed()    ─┼─ run in parallel
  │    └─ scrapeNaukri()   ─┘
  │    └─ deduplicate results (sha256 hash)
  │
  ├─ saveJobsToFirestore(jobs)
  │    └─ for each job:
  │         ├─ check if already exists in Firestore
  │         ├─ if exists: update "updatedAt" only
  │         └─ if new:
  │              ├─ save full job document
  │              ├─ scoreJobMatch(candidateProfile, jobDescription) → Gemini
  │              ├─ update Firestore with score, label, reason
  │              └─ if score >= 80: sendJobAlert() → Telegram
  │
  └─ return { success: true, totalJobs, jobs }
```

### Flow 2: LinkedIn Post Rewrite (coming — currently mock)
```
User types draft in frontend
  → POST /api/rewrite (to be built)
  → aiRouter("rephrase", prompt)
  → generateWithGemini(prompt, "gemini-3.1-flash-lite-preview")
  → 3 variations returned to frontend
```

### Flow 3: Telegram Alert
```
New job saved to Firestore
  → AI scores the job (finalScore = 87)
  → score >= 80 → sendJobAlert(job)
  → alerts.ts formats message with emojis
  → telegram.ts POSTs to Telegram API
  → Message arrives in your Telegram instantly
```

---

## 6. Database Structure (Firestore)

### Collection: `jobs`

Each document in this collection represents one job listing.

| Field | Type | Description |
|---|---|---|
| `jobId` | string | Unique ID (sha256 hash of title+company+link) — also the Firestore document ID |
| `title` | string | Job title (e.g. "Senior React Developer") |
| `company` | string | Company name (e.g. "Google") |
| `location` | string | Job location (e.g. "Bangalore" or "Remote") |
| `link` | string | Direct URL to the job listing |
| `source` | string | Where it was scraped from: "LinkedIn", "Indeed", or "Naukri" |
| `sourcePriority` | number | 1=LinkedIn, 2=Indeed, 3=Naukri (for future sorting) |
| `keywordUsed` | string | The search keyword that found this job |
| `scrapedAt` | timestamp | When it was first scraped |
| `createdAt` | timestamp | When it was saved to Firestore |
| `updatedAt` | timestamp | Last time it was seen/updated |
| `processed` | boolean | Reserved for future processing flags |
| `matchScore` | number | AI match score 0–100 |
| `matchLabel` | string | "Excellent Match" / "High Match" / "Moderate Match" / "Low Match" |
| `matchReason` | string | AI explanation of why this job matches |
| `scoredAt` | timestamp | When the AI scoring happened |

### Collections Planned (not yet built)
| Collection | Purpose |
|---|---|
| `users` | Store user profiles, candidate info, subscription status |
| `alerts` | Log of all Telegram alerts sent |
| `posts` | Saved LinkedIn post drafts and rewrites |

---

## 7. Environment Variables & Secrets

These are sensitive values stored securely in Replit Secrets (never in code).

| Secret Name | What It Is | Where It's Used |
|---|---|---|
| `FIREBASE_PROJECT_ID` | The ID of your Firebase project (`postiq-01`) | `server/firebase.ts` — identifies which Firebase project to connect to |
| `FIREBASE_CLIENT_EMAIL` | Service account email from Firebase | `server/firebase.ts` — authenticates your server with Firebase |
| `FIREBASE_PRIVATE_KEY` | Private key from Firebase service account | `server/firebase.ts` — signs the authentication (kept strictly secret) |
| `FIREBASE_DATABASE_ID` | Name of the Firestore database (`postiq-db`) | `server/firebase.ts` — targets the correct database (defaults to "postiq-db" if not set) |
| `GEMINI_API_KEY` | API key from Google AI Studio | `server/gemini.ts` — authenticates all AI requests to Gemini |
| `TELEGRAM_BOT_TOKEN` | Token from @BotFather on Telegram | `server/telegram.ts` — authenticates your Telegram bot |
| `TELEGRAM_CHAT_ID` | Your Telegram chat/channel ID | `server/telegram.ts` — tells the bot where to send messages |
| `CANDIDATE_PROFILE` | (Optional) Your real resume/skills summary | `server/scrapers/index.ts` — if set, uses your real profile for scoring; otherwise uses the dummy profile |

### How to get each one:
- **Firebase credentials**: Firebase Console → Project Settings → Service Accounts → Generate new private key
- **Gemini API key**: Google AI Studio (aistudio.google.com) → API Keys
- **Telegram Bot Token**: Open Telegram → search @BotFather → `/newbot`
- **Telegram Chat ID**: Open Telegram → search @userinfobot → send any message

---

## 8. API Endpoints Reference

| Method | URL | What It Does |
|---|---|---|
| `GET` | `/api/jobs/scan?keyword=react` | Scrapes jobs for a keyword, saves to Firestore, scores with AI, sends alerts |
| `POST` | `/api/test-match-score` | Tests the AI scoring engine with a dummy candidate + job profile |
| `POST` | `/api/test-alert` | Sends a test Telegram alert with a dummy job (score: 95) |

### Example: Scan for jobs
```
GET https://your-app.replit.app/api/jobs/scan?keyword=product+manager
```

Response:
```json
{
  "success": true,
  "totalJobs": 47,
  "jobs": [
    {
      "title": "Product Manager",
      "company": "Flipkart",
      "location": "Bangalore",
      "link": "https://...",
      "source": "LinkedIn",
      "matchScore": 87,
      "matchLabel": "High Match"
    }
  ]
}
```

### Example: Test Alert
```
POST https://your-app.replit.app/api/test-alert
```

Response:
```json
{
  "success": true,
  "message": "Telegram alert sent successfully."
}
```

---

## 9. AI Smart Routing Table

Every AI task is automatically sent to the right Gemini model.

| Feature | Task Code | Model | Why |
|---|---|---|---|
| LinkedIn Rephraser | `rephrase` | `gemini-3.1-flash-lite-preview` | Fast and cost-effective for content |
| Hook Generator | `hook` | `gemini-3.1-flash-lite-preview` | Quick creative task |
| Post Formatter | `formatter` | `gemini-3.1-flash-lite-preview` | Simple formatting |
| Telegram Summary | `telegram_summary` | `gemini-3.1-flash-lite-preview` | Short output needed |
| General Content | `content` | `gemini-3.1-flash-lite-preview` | Standard content generation |
| Resume Match | `resume_match` | `gemini-3.1-pro-preview` | Deep analysis required |
| Job Analysis | `job_analysis` | `gemini-3.1-pro-preview` | Complex reasoning |
| Career Advice | `career_advice` | `gemini-3.1-pro-preview` | Nuanced guidance |
| Resume Review | `resume_review` | `gemini-3.1-pro-preview` | Detailed evaluation |
| **Fallback (any)** | any | `gemini-3-flash-preview` | If primary model fails/overloaded |

---

## 10. Testing Guide

### Test Firebase Connection
On server startup, if Firebase is connected you'll see:
```
🔑 Firebase: connecting to project "postiq-01", database "postiq-db"
```
If you see an error about missing credentials, check your Firebase secrets.

### Test Gemini AI
```
POST /api/test-match-score
```
If Gemini is working, you'll get back a JSON with scores like:
```json
{ "success": true, "result": { "finalScore": 92, "label": "Excellent Match", ... } }
```

### Test Telegram Alert
```
POST /api/test-alert
```
You should receive a Telegram message in your bot chat immediately.
If it fails, check `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` in secrets.

### Test Job Scraper
```
GET /api/jobs/scan?keyword=software+engineer
```
Returns jobs from LinkedIn, Indeed, and Naukri. Check Firestore console to confirm they were saved.

### Test AI Routing
The `aiRouter` is tested on every server startup:
```
🤖 aiRouter: task="rephrase" → model=gemini-3.1-flash-lite-preview (flash)
✅ aiRouter test passed
```

### Test the Frontend
Open the app in your browser:
1. Paste a rough LinkedIn post draft into the text area
2. Select a persona (Founder, Job Seeker, etc.)
3. Click "Rewrite" — 3 variations should appear
4. Click copy on any variation

---

## 11. Recommended Next Steps (Roadmap)

### Priority 1 — Core Product Completion
- **Connect LinkedIn Rewriter to real Gemini API**
  The frontend currently shows mock output. Wire it to `POST /api/rewrite` → `aiRouter("rephrase", prompt)`.

- **Add user authentication**
  Firebase Auth or a simple email/password system. Every user should have their own account and profile.

- **Store candidate profile per user**
  Replace the `DUMMY_CANDIDATE_PROFILE` with a real profile entered by the user during onboarding.

### Priority 2 — Automation
- **Add scheduled job scanning (Cron job)**
  Instead of manually calling `/api/jobs/scan`, set up a timer to run scans every few hours automatically. Tools: node-cron, or a cloud scheduler.

- **Improve scraper reliability**
  LinkedIn frequently updates its HTML structure, which can break scrapers. Consider adding a fallback to the LinkedIn Jobs API or a third-party job data provider.

### Priority 3 — Intelligence
- **Resume tailoring**
  Given a job description, automatically rewrite the user's resume summary to match. Task code: `resume_match` → already routed to Pro model.

- **LinkedIn post scheduling**
  Let users save and schedule posts directly from the app.

- **Post performance predictor**
  Use AI to estimate engagement potential before posting (hook strength, readability score, hashtag suggestions).

### Priority 4 — Growth & Monetization
- **Freemium paywall on the backend**
  Track usage per user in Firestore. Limit free users to 3 rewrites/day. Premium users get unlimited access.

- **User onboarding flow**
  First-time users should be guided to enter their profile (skills, experience, target role) before using the app.

- **Referral system**
  Give users a bonus rewrite for each friend they refer.

---

*This documentation reflects the state of Postiq as of April 2026. Update this file as new features are added.*
