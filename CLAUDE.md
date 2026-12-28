# Microsoft Agent Framework (Python) + vue harness

<!-- GENERATED from registry.json by 2-shared/qa-kit/registry.py. Do not edit: change the registry entry. -->

Docs QA harness for CopilotKit + Microsoft Agent Framework (Python) (vue): https://docs.copilotkit.ai/vue/ms-agent-python. One route per doc page, doc code verbatim, one clip per working page. The goal is to find doc defects; fixes that hide one are banned.

## Rules

`.qa/` is the vendored copy of the shared tooling and rules (written by the sync script; never edit it here). Only the core is always loaded; open the pack for the job at hand.

@.qa/rules/CORE.md

- Building or changing a page, probing, findings: [.qa/rules/packs/build.md](.qa/rules/packs/build.md)
- Recorder actions and clips: [.qa/rules/packs/clip.md](.qa/rules/packs/clip.md)
- Doc drift and versions: [.qa/rules/packs/drift.md](.qa/rules/packs/drift.md)

Every clip is watched by a person before it is uploaded. Never review, score or summarise a recorded clip, and never build anything that does.

## This harness

- Ports (never 3000 / 8000):
  - **5270**: frontend (Vite)
  - **8270**: runtime (my-copilot-app/server.agents.ts, one CopilotRuntime per path prefix)
  - **8271**: quickstart agent (backend/main.py, Microsoft Agent Framework quickstart main.py)
  - **8272**: page agents (backend/pages.py): build with agents, shared state, HITL, readables, sub-agents and the failing pages' verbatim agents
  - **8275**: the Vue quickstart's own server.ts (BuiltInAgent, quickstart route only)
- Keys: `OPENAI_API_KEY`, `CPK_INTELLIGENCE_API_KEY`. Names in `.env.example`; values in gitignored env files locally and GitHub secrets in CI. Never print or commit them.
- Copied from openai-agents-python/vue: the Vue guide pages' code is the same on both doc trees; the Python agents are Microsoft Agent Framework (backend/), not OpenAI Agents SDK.
- Status of every page comes from the team doc (2-shared/team-doc/team-testing-doc.docx, Microsoft-agent-framework (Python) > Guides (Vue)); pages it does not cover were set ✅ by the owner.
- The Vue quickstart is the generic BuiltInAgent quickstart (my-copilot-app/server.ts, 8275); every other page runs on server.agents.ts (8270), whose HttpAgents reach backend/main.py (8271, the MS Agent Framework quickstart main.py) and backend/pages.py (8272).
- Every add_agent_framework_fastapi_endpoint call needs single_user=True (CHANGED; the published call raises at startup).
- The doc's ports 5173 / 8200 / 8000 are overridden.
- Env files: `backend/.env` (`OPENAI_API_KEY`), `my-copilot-app/.env.intelligence` (`CPK_INTELLIGENCE_API_KEY`, Threads pages).
- `vite` dev never type-checks: `vue-tsc` / `vite build` errors are build-only findings.
- The Declarative pages (Components and surfaces + 8 sub-pages) live under /ms-agent-python/generative-ui/components with Vue tabs (not under /vue/ms-agent-python): their `docPath` is a full URL. They run through the runtime's per-page prefixes on 8272 /genui-components (backend/b_genui_components.py), a Microsoft Agent Framework agent that passes the run's context to its model; nothing renders on the quickstart agent (FINDINGS.md #19).
- Start everything: `bash start-all.sh`. Recorder: `autorecorder/` (`npm run record -- --pages=<id>`, `doctor`); `autorecorder/core/` is generated, never edited here.
- `assignment.json` is the single record per page: status, findings, and for a working page its clip.

## Working from this repo alone

The rules mention files of the pipeline workspace (`registry.json`, `2-shared/qa-kit/sync.sh`, `registry.py`, `3-output/`). Without that workspace:
- Shared tools are in `.qa/`: `python .qa/pages/deliver.py`, `node .qa/tools/drift.mjs`, `npx tsx ../.qa/tools/probe.mts` (from `autorecorder/`).
- Put downloaded CI runs and approved clips in `out/<YYYY-MM-DD>/runs/` and `out/<YYYY-MM-DD>/deliver/` (gitignored), in place of `3-output/<date>/`.
- Ports, CI settings, the rules and `autorecorder/core/` are set in the pipeline workspace: never edit them here; ask the owner.
