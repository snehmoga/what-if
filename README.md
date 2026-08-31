# WHAT IF?

Interactive hypothetical future simulator built with Next.js, TypeScript, Tailwind CSS and designed for Supabase/Vercel.

## Run

npm install
npm run dev

Open http://localhost:3000

## Environment

Copy `.env.example` to `.env.local`. Supabase and AI keys are optional for the demo; the scenario API has a mock generator fallback.

## Routes

- `/` — landing and scenario creator
- `/explore` — scenario discovery
- `/scenario/[id]` — interactive simulation
- `/dashboard` — user dashboard shell
- `/api/scenarios` — scenario generation API
