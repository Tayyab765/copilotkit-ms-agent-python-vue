<script setup lang="ts">
// HARNESS: one Vite app, one root per doc page, chosen by path (the docs' main.ts mounts ./App.vue).
// A page whose import is broken only breaks its own route.
import { defineAsyncComponent } from "vue";
import QuickstartApp from "./pages/QuickstartApp.vue";
const page = (l: () => Promise<any>) => defineAsyncComponent(l);
const routes: Record<string, unknown> = {
  "/": QuickstartApp,
  "/quickstart": QuickstartApp,
  "/build-with-agents": page(() => import("./pages/BuildWithAgentsApp.vue")),
  // chat pages
  "/prebuilt-components": page(() => import("./pages/PrebuiltComponentsApp.vue")),
  "/slots": page(() => import("./pages/SlotsApp.vue")),
  "/headless-ui": page(() => import("./pages/HeadlessUiApp.vue")),
  "/threads-drawer": page(() => import("./pages/ThreadsDrawerApp.vue")),
  "/headless-threads": page(() => import("./pages/HeadlessThreadsApp.vue")),
  // genui pages
  "/frontend-tools": page(() => import("./pages/FrontendToolsApp.vue")),
  "/tool-based": page(() => import("./pages/ToolBasedApp.vue")),
  "/tool-rendering": page(() => import("./pages/ToolRenderingApp.vue")),
  "/state-rendering": page(() => import("./pages/StateRenderingApp.vue")),
  "/mcp-apps": page(() => import("./pages/McpAppsApp.vue")),
  // interact pages
  "/shared-state": page(() => import("./pages/SharedStateApp.vue")),
  "/shared-state-rendering": page(() => import("./pages/RenderingInAppApp.vue")),
  "/shared-state-streaming": page(() => import("./pages/StreamingApp.vue")),
  "/shared-state-readonly": page(() => import("./pages/AgentReadonlyApp.vue")),
  "/hitl": page(() => import("./pages/HitlApp.vue")),
  "/use-interrupt": page(() => import("./pages/UseInterruptApp.vue")),
  "/headless-interrupts": page(() => import("./pages/HeadlessInterruptsApp.vue")),
  "/governed-actions": page(() => import("./pages/GovernedActionsApp.vue")),
  "/webmcp": page(() => import("./pages/WebmcpApp.vue")),
  "/readables": page(() => import("./pages/ReadablesApp.vue")),
  "/subagents": page(() => import("./pages/SubagentsApp.vue")),
};
const Root = routes[location.pathname.replace(/\/$/, "") || "/"] ?? QuickstartApp;
</script>
<template><component :is="Root" /></template>
