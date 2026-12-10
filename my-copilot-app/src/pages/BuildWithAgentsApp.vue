<script setup lang="ts">
// ADDED: Build with agents has no app code (it connects a coding agent to the CopilotKit MCP docs server).
// A chat on the quickstart's provider, whose agent has the page's MCP server as a tool
// (backend/build_with_agents.py), so the page's own test prompt can be asked.
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
</script>

<template>
  <CopilotKitProvider runtime-url="http://localhost:8270/build-with-agents/api/copilotkit">
    <div style="height: 100vh">
      <CopilotChat />
    </div>
  </CopilotKitProvider>
</template>
