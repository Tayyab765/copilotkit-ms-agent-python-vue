<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import { standardUI } from "@copilotkit/vue/v2/generative-ui";
</script>

<template>
  <!-- CHANGED: doc runtime-url="/api/copilotkit" 404s on Vite; harness runtime 8270, /markdown-mode prefix = HttpAgent to the MS Agent Framework quickstart agent on 8271 (backend/main.py). -->
  <CopilotKitProvider runtime-url="http://localhost:8270/markdown-mode/api/copilotkit" :generativeUI="{ ui: standardUI, transport: 'markdown' }">
    <slot />
  </CopilotKitProvider>
</template>
