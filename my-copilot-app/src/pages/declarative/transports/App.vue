<script setup lang="ts">
// ADDED: the page gives only the provider tag ("Tool transport"); its imports and <slot />.
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import { standardUI } from "@copilotkit/vue/v2/generative-ui";
</script>

<template>
  <!-- CHANGED: doc runtime-url="/api/copilotkit" 404s on Vite; harness runtime 8270, /transports prefix = HttpAgent to the MS Agent Framework quickstart agent on 8271 (backend/main.py), with the page's runtime option generativeUI: true (server.agents.ts). -->
  <CopilotKitProvider runtime-url="http://localhost:8270/transports/api/copilotkit" :generativeUI="{ ui: standardUI }">
    <slot />
  </CopilotKitProvider>
</template>
