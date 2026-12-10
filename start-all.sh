#!/usr/bin/env bash
# HARNESS: starts Microsoft Agent Framework (Python) + Vue on its harness ports (QA-RULES §4: never 3000/8000).
#   8271 quickstart agent (backend/main.py: the MS Agent Framework quickstart main.py; the Vue quickstart shows none)
#   8272 page agents (backend/pages.py: one AG-UI endpoint per page agent)
#   8270 runtime (my-copilot-app/server.agents.ts; doc: 8200), one CopilotRuntime per path prefix
#   8275 the Vue quickstart's own server.ts (BuiltInAgent; doc: 8200), used by the quickstart route only
#   5270 Vite (doc: 5173)
# Keys: backend/.env (OPENAI_API_KEY), my-copilot-app/.env.intelligence (CPK_INTELLIGENCE_API_KEY, threads pages). Names in .env.example.
cd "$(dirname "$0")"
mkdir -p logs
(cd backend && uv run --env-file .env uvicorn main:app --port 8271 > ../logs/backend-8271.log 2>&1) &
(cd backend && uv run --env-file .env uvicorn pages:app --port 8272 > ../logs/backend-8272.log 2>&1) &
cd my-copilot-app
(PORT=8270 npx tsx server.agents.ts > ../logs/runtime-8270.log 2>&1) &
# HARNESS: Vue quickstart: its own server.ts verbatim (BuiltInAgent), port 8200 -> 8275 via the doc's PORT override
(PORT=8275 npx tsx --env-file=../backend/.env server.ts > ../logs/runtime-8275.log 2>&1) &
(npm run dev > ../logs/vite-5270.log 2>&1) &
wait
