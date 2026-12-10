<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
// HARNESS: the Sub-Agents page shows no frontend code at all ("Rendering a live delegation log" is empty); provider + chat from the quickstart.
</script>

<template>
  <!-- HARNESS: runtime-url -> harness runtime 8270 /subagents (the page's subagents_agent.py, backend/c_subagents.py, on 8272) -->
  <CopilotKitProvider runtime-url="http://localhost:8270/subagents/api/copilotkit">
    <CopilotChat />
  </CopilotKitProvider>
</template>
