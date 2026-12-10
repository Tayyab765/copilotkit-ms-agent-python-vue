<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import AgentExperience from "./components/AgentExperience.vue";
</script>

<template>
  <!-- HARNESS: doc runtime-url="/api/copilotkit" 404s on Vite; harness runtime 8270, /tool-rendering prefix = backend/pages.py (8272). -->
  <CopilotKitProvider runtime-url="http://localhost:8270/tool-rendering/api/copilotkit"><AgentExperience /></CopilotKitProvider>
</template>
