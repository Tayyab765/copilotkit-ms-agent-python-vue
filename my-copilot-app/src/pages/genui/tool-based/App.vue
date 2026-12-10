<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import AgentExperience from "./components/AgentExperience.vue";
</script>

<template>
  <!-- HARNESS: doc runtime-url="/api/copilotkit" 404s on Vite (no proxy shown); harness runtime on 8270 (quickstart agent). -->
  <CopilotKitProvider runtime-url="http://localhost:8270/api/copilotkit">
    <AgentExperience />
  </CopilotKitProvider>
</template>
