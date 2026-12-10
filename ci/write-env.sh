#!/usr/bin/env bash
# CI only: writes this repo's env files from the job's secrets (never logged). Called by the
# generated .github/workflows/daily.yml; this file is the repo-specific part of that workflow.
# CPK_INTELLIGENCE_API_KEY reaches the threads runtime (my-copilot-app/server.chat.ts) as a job env var.
set -eu
[ -n "${OPENAI_API_KEY:-}" ] || echo "::warning::secret OPENAI_API_KEY is not set; the doc agents will fail"
# Doc (MS Agent Framework quickstart, Python tab): backend .env holds OPENAI_API_KEY (and OPENAI_CHAT_MODEL_ID).
printf 'OPENAI_API_KEY=%s\n' "$OPENAI_API_KEY" > backend/.env
printf 'OPENAI_CHAT_MODEL_ID=%s\n' "${OPENAI_CHAT_MODEL_ID:-gpt-6-luna}" >> backend/.env
