// HARNESS: the Vue quickstart (docs.copilotkit.ai/vue/ms-agent-python) only sets up BuiltInAgent; no Vue page shows
// a runtime that reaches a Microsoft Agent Framework agent. This is the Vue quickstart's server.ts
// (createCopilotNodeListener) with HttpAgents in place of BuiltInAgent, one CopilotRuntime per path prefix:
//   /api/copilotkit            -> 8271 quickstart agent (backend/main.py, MS Agent Framework quickstart main.py)
//   /<page>/api/copilotkit     -> 8272 page agents (backend/pages.py)
//   chat + threads prefixes    -> server.chat.ts
// Port 8270 (doc: 8200, QA-RULES §4).
import { createServer } from "node:http";
import { HttpAgent } from "@ag-ui/client";
import { CopilotRuntime } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";
import { chatListeners } from "./server.chat"; // HARNESS (chat pages): their runtimes, see server.chat.ts

const AGENT_URL = process.env.AGENT_URL ?? "http://localhost:8271/"; // HARNESS: doc 8000 -> 8271
const PAGES_URL = process.env.PAGES_URL ?? "http://localhost:8272"; // HARNESS: backend/pages.py

function runtimeFor(url: string, extra: Record<string, unknown> = {}) {
  return new CopilotRuntime({
    ...extra,
    agents: {
      default: new HttpAgent({ url }),
      // HARNESS: agent ids the Vue pages use that nothing registers: Shared State "workspace",
      // State Streaming "writer", State Rendering "researcher". Same agent under those names.
      workspace: new HttpAgent({ url }),
      writer: new HttpAgent({ url }),
      researcher: new HttpAgent({ url }),
    },
  });
}

// prefix -> agent URL
const RUNTIMES: Record<string, string> = {
  "": AGENT_URL,
  "/mcp-apps": AGENT_URL,
  "/build-with-agents": `${PAGES_URL}/build-with-agents`,
  "/shared-state": `${PAGES_URL}/shared-state`,
  "/shared-state-streaming": `${PAGES_URL}/shared-state-streaming`,
  // State Rendering: the page's own shared_state_streaming.py blocks (backend/b_state_rendering.py)
  "/state-rendering": `${PAGES_URL}/state-rendering`,
  "/tool-rendering": `${PAGES_URL}/tool-rendering`,
  "/hitl": `${PAGES_URL}/hitl`,
  "/readables": `${PAGES_URL}/readables`,
  "/subagents": `${PAGES_URL}/subagents`,
  // Declarative generative UI pages (/ms-agent-python/generative-ui/components/...). Their Vue tabs set up a BuiltInAgent
  // (Components and surfaces, step 2); for an existing setup the page says "Do step 3 only ... Your agent must pass the
  // run's tools and context to its model". The quickstart agent (backend/main.py) does not pass the context, so nothing
  // renders on it (FINDINGS.md #19). FIX, as in the AG2 and Deep Agents harnesses: a framework agent that passes both on
  // (backend/b_genui_components.py).
  "/components": `${PAGES_URL}/genui-components`,
  "/surfaces": `${PAGES_URL}/genui-components`,
  "/catalogs": `${PAGES_URL}/genui-components`,
  "/standard-catalog": `${PAGES_URL}/genui-components`,
  "/state-and-actions": `${PAGES_URL}/genui-components`,
  "/theming": `${PAGES_URL}/genui-components`,
  "/transports": `${PAGES_URL}/genui-components`,
  "/markdown-mode": `${PAGES_URL}/genui-components`,
  "/from-a2ui": `${PAGES_URL}/genui-components`,
};

const RUNTIME_OPTIONS: Record<string, Record<string, unknown>> = {};
// doc (MCP Apps, server.ts), the mcpApps block verbatim except the url. The doc's `agents: { default: agent }`
// uses an `agent` it never defines: the HttpAgent from runtimeFor() stands in.
RUNTIME_OPTIONS["/mcp-apps"] = {
  mcpApps: {
    servers: [
      {
        type: "http",
        url: process.env.MCP_URL ?? "https://mcp.excalidraw.com/mcp", // HARNESS: doc placeholder https://mcp.example.com/mcp; Excalidraw is the page's own example server
        serverId: "support-tools",
      },
    ],
  },
};

// doc (Transports, "Tool transport"): `generativeUI: true` on the CopilotRuntime, verbatim (the doc's
// app/api/copilotkit/route.ts is a Next.js file; this harness's runtime is this Node server).
RUNTIME_OPTIONS["/transports"] = { generativeUI: true };

const listeners = Object.entries(RUNTIMES)
  .sort((a, b) => b[0].length - a[0].length)
  .map(([prefix, url]) => ({
    prefix,
    listener: createCopilotNodeListener({
      runtime: runtimeFor(url, RUNTIME_OPTIONS[prefix]),
      basePath: `${prefix}/api/copilotkit`,
      cors: true,
    }),
  }));

listeners.unshift(...chatListeners); // HARNESS (chat pages): before the "" fallback

const port = Number(process.env.PORT ?? 8270);

createServer((req, res) => {
  const hit = listeners.find((l) => (req.url ?? "").startsWith(`${l.prefix}/api/copilotkit`));
  if (!hit) {
    res.statusCode = 404;
    res.end("not found");
    return;
  }
  return hit.listener(req, res);
}).listen(port, () => {
  console.log(`Copilot Runtime listening at http://localhost:${port}/api/copilotkit`);
});
