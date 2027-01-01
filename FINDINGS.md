# Findings: CopilotKit docs, Microsoft Agent Framework (Python) + Vue

Open doc defects for https://docs.copilotkit.ai/vue/ms-agent-python (Vue 3 + Vite frontend, Microsoft Agent Framework Python backend). Page statuses come from the team QA doc (`team-testing-doc.docx`, Microsoft-agent-framework (Python) > Guides (Vue)); pages it does not cover were set ✅ by the owner. No probes were run to set statuses, except for State Rendering and Agent Read-Only Context (two probes each, 2026-12-21, which overrule the team doc) and the Declarative pages (Components and surfaces + sub-pages, MS Agent main sidebar, Vue tab), which have no team-doc row for this column and were set from two probes each.
Stack: @copilotkit/vue 1.93.1, @copilotkit/runtime 1.93.1, @ag-ui/client 1.0.6, vue 3.5.46, vite 8.3.8, zod 4.6.7; agent-framework-core 1.29.0, agent-framework-ag-ui 1.9.0, agent-framework-openai 1.19.1, ag-ui-protocol 1.0.0, fastapi 0.162.7, uvicorn 0.58.0; Python 3.13.15, Node 24.21.0, npm 12.2.0; Microsoft Windows 11 Home Single Language. Docs: https://docs.copilotkit.ai/vue/ms-agent-python (snapshot 2026-12-10); the Declarative pages: https://docs.copilotkit.ai/ms-agent-python/generative-ui/components (read 2026-12-10).

## Dev blockers

### [Tool Call Rendering](https://docs.copilotkit.ai/vue/ms-agent-python/generative-ui/tool-rendering)
**#1 Team doc: ❌ Not Working.**
- **Doc:** the backend block (`src/agents/agent.py`) starts with `from tools import (get_weather_impl, query_data_impl, ...)`, but no `tools` module appears anywhere on the page. It defines `STATE_SCHEMA`, `PREDICT_STATE_CONFIG` and three tools, but never builds or serves an agent. The Vue `WeatherToolCard.vue` reads `parameters.city` and registers `z.object({ city: z.string() })`, while the backend `get_weather` takes `location`.
- **Result:** team doc: not working. **Confirmed by harness:** the agent only imports with an ADDED `backend/tools.py` and an ADDED `create_tool_rendering_agent`.

### [State Rendering](https://docs.copilotkit.ai/vue/ms-agent-python/generative-ui/state-rendering)
**#2 The progress panel never changes: the agent on the page writes a different state key from the one the UI reads.**
- **Doc:** `ResearchProgress.vue` reads `type ResearchState = { status?: string; draft?: string; completed?: number; total?: number };`. The page's agent (`shared_state_streaming.py`) streams only `document`: `PREDICT_STATE_CONFIG = {"document": {"tool": "write_document", "tool_argument": "document"}}`. The page promises: "The status line and the progress bar change while the agent runs, and the draft text grows as the tokens arrive."
- **Result:** the panel stays on "Idle" with an empty progress bar and no draft, while the agent streams `STATE_DELTA {"op":"replace","path":"/document",...}` and ends with `STATE_SNAPSHOT {"document":"The sky appears blue ..."}`. No error is shown. 2 of 2 probes fail (2026-12-21, and again 2026-12-28 with the doc unchanged).
- **Also missing:** `instructions=SYSTEM_PROMPT` is never defined on the page (ADDED in the harness), and nothing shows how to register the agent as `researcher`.

### [Render agent state in your app](https://docs.copilotkit.ai/vue/ms-agent-python/shared-state/rendering-in-app)
**#3 Team doc: ❌ Not working.**
- **Doc:** "Ask the agent to mark the prototype item as done. The item's `data-done` changes to `true` on the canvas without a page reload." The page shows only the Vue canvas. For the agent it says "the same agent" and links Shared State, whose agent writes only `notes` (via `set_notes`).
- **Result:** team doc: not working. No agent on either page writes the canvas's `items`.

### [Agent Read-Only Context](https://docs.copilotkit.ai/vue/ms-agent-python/shared-state/agent-readonly)
**#5 The agent never sees the context, so it cannot name the workspace.**
- **Doc:** "Ask the agent which workspace is active. It answers `northstar`." On how the agent gets the value, the page says only: "Sent to the agent with every run. The Built-in Agent adds each entry to its system prompt. A Python LangChain agent adds the entries through `CopilotKitMiddleware`." It shows no Microsoft Agent Framework code and does not say that any is needed.
- **Result:** the agent (the MS Agent Framework quickstart's) replies "I can’t see which workspace is active from here. You can check the workspace switcher in your app." The browser does send the entry (`context: [{"description":"Active workspace","value":"northstar"}]`), but it does not reach the model. No error is shown. 2 of 2 probes fail (2026-12-21, and again 2026-12-28 with the doc unchanged). The docs' React page (https://docs.copilotkit.ai/ms-agent-python/shared-state/agent-readonly) has the missing step, "Add the context to the model's messages yourself"; the Vue page leaves it out.

### [Components and surfaces](https://docs.copilotkit.ai/ms-agent-python/generative-ui/components) (and Surfaces, Catalogs, Standard catalog, State and actions, Theming, Transports, Markdown mode, Adopt from A2UI)

- **#19** No generative UI renders with the Microsoft Agent Framework quickstart agent. Works with the fix below. The Vue tab sets up only a `BuiltInAgent` (step 2); for an existing agent the page says only:
  **Doc:** "Already have CopilotKit running? Do step 3 only. ... Your agent must pass the run's tools and context to its model, as in step 2. For a LangChain Python agent, add `CopilotKitMiddleware`." Nothing says how to do that for Microsoft Agent Framework.
  **Result:** on the MS Agent Framework quickstart agent (`add_agent_framework_fastapi_endpoint`) the model gets the `render_ui` tool but not the runtime's guide or catalog (133 input tokens vs ~23,800 on the AG2 harness for the same request); it invents operations and the runtime rejects them: `{"status":"rendered","applied":0,"rejected":[{"index":0,"reason":"operation needs \"version\":\"1.0\""}]}`. Nothing renders and no text reply comes; Markdown mode returns a plain HTML file instead of an `a2ui` block. All 9 pages, 2 of 2 probes each (2026-12-10).
  **Fix (in the harness, as on AG2 and Deep Agents):** the pages' runtimes in `my-copilot-app/server.agents.ts` point at `backend/b_genui_components.py` (8272 `/genui-components`): the Readables page's `ContextAwareAgent` (context entries into a system message) with step 2's system prompt. All 9 pages then render (2 of 2 probes each, 2026-12-28), so they are ✅.
  For the docs: in the "Do step 3 only" path, say that a Microsoft Agent Framework agent must pass the context on, and show or link this code.
  The page's prompt "Compare the Starter, Team, and Enterprise plans in a table" still gets a question back first; the table renders once the reader answers.

### [Sub-agents](https://docs.copilotkit.ai/vue/ms-agent-python/multi-agent/subagents)
**#14 The delegation log has no Vue code, and every sub-agent call fails.**
- **Doc:** "On the frontend, the delegation log is a reactive render of the `delegations` slot" is followed by no Vue code, and the Code tab's frontend files are React. The supervisor (`create_subagents_agent`) is not in the snippets, but the Code tab's `subagents_agent.py` has it. The text also refers to "the Built-in Agent example" and "the LangGraph excerpt above".
- **Result:** the log has to be written by hand for Vue.
- **Error (backend):** with the Code tab's `subagents_agent.py` verbatim, `research_agent`, `writing_agent` and `critique_agent` all fail: `ChatClientException: ... <asyncio.locks.Event object ...> is bound to a different event loop`, or the run hangs on the first sub-agent (2 runs, 2027-01-01). `_invoke_sub_agent` uses `asyncio.run` in a worker thread on the supervisor's chat client.

## Minor notes

- **#4** [State Streaming](https://docs.copilotkit.ai/vue/ms-agent-python/shared-state/streaming): the agent uses `instructions=SYSTEM_PROMPT,  # tells the model to call write_document`, but the page never defines `SYSTEM_PROMPT`; a short one is ADDED in the harness, and the draft then streams as documented.
- **#6** Quickstart / all pages: the Vue quickstart sets up only `BuiltInAgent` (its callout says to use "your framework's quickstart" for an existing agent, with no link), and every page's `runtime-url="/api/copilotkit"` 404s on Vite (no proxy or runtime for a Microsoft Agent Framework agent shown). Harness: `server.agents.ts` + the MS Agent Framework quickstart's `main.py`.
- **#7** All MS Agent Framework agents: `add_agent_framework_fastapi_endpoint(app=app, agent=agent, path="/")` raises at startup with agent-framework-ag-ui 1.8 until `single_user=True` is added.
- **#8** Prebuilt Components / Threads Drawer: `agent-id` "my-agent" / "support" that nothing registers (team doc note for Prebuilt Components).
- **#9** Threads Drawer / Headless Threads: need the CopilotKit Intelligence platform (team doc note); Headless Threads' `server.ts` uses `agent` and `verifyAppSession` without defining them.
- **#10** WebMCP: `OrderSearch.vue` calls `searchOrders()`, which the page never defines (team doc issue); stubbed in the harness.
- **#11** Shared State: `create_shared_state_read_write_agent` uses `instructions=SYSTEM_PROMPT`, never shown; the streaming sample is introduced as "the LangChain (Python) version".
- **#12** HITL Overview: the agent block uses `chat_client`, which it never builds.
- **#13** Readables: the only frontend snippet is React (`YourComponent.tsx`, `"use client"`, `@copilotkit/react-core/v2`, `useState`) on the Vue page; the Python excerpt never calls `create_agent`. Harness: a Vue translation (ADDED) of the same `useAgentContext` call.
- **#15** Pausing the Agent for Input / Headless Interrupts: no backend is shown ("The backend instructs the model to call it"); both pages use `useHumanInTheLoop`, and the `useInterrupt` Approve / Cancel example is never mounted in the page's App.vue.
- **#16** MCP Apps: `agents: { default: agent }` uses an undefined `agent`; the server URL is the `mcp.example.com` placeholder.
- **#17** Governed Actions: no agent shown; `handleApproval` calls `executeSideEffect`, never defined.
- **#18** Slots: two different snippets are both titled `SupportChat.vue`.

- **#20** [Surfaces](https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/surfaces): `FeaturedProducts.vue` imports `../product`, `../shop-ui` and `./ProductRow.vue`, which the page never shows (`shop-ui` is on the next page, Catalogs); no product source is given, so "Show me cheap running shoes" gets a question back (budget / no catalog); with products in a follow-up the agent swaps the Featured Products row.
- **#21** [Catalogs](https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/catalogs): `ProductCard`'s description says "Copy every value from a product of a tool result", but no page gives that tool; the products have to be given in the prompt.
- **#22** [State and actions](https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/state-and-actions): two separate `src/shop-ui.ts` snippets (state + `bind`, then `functions` + `events`) for the same `ProductCard` must be merged by hand; `useCartStore` (`./cart-store`) is never shown, the snippets leave out the `z`, `createGenerativeUI` and `ProductCard` imports, and the page's `ProductCard.vue` never renders the bound `inCart`.
- **#23** [Adopt from A2UI](https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/from-a2ui): the Vue "After" catalog uses `Airport`, `Arrow` and `z` without defining or importing them.
- **#24** [Standard catalog](https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/standard-catalog) / [Components and surfaces](https://docs.copilotkit.ai/ms-agent-python/generative-ui/components): the Map note says "Run `npm install maplibre-gl`", which installs maplibre-gl 6.22.0 (npm latest), but `@copilotkit/vue` 1.92.0 declares `peerOptional maplibre-gl@"^5.0.0"`, so the install fails with ERESOLVE ("Conflicting peer dependency: maplibre-gl@5.24.1"). Harness: `maplibre-gl@^5.24.1` (CI run of 2026-12-10 failed at npm install on all shards).

## Build-only
