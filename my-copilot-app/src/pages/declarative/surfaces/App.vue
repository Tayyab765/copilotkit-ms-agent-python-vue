<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import type { GenerativeUIErrorInfo } from "@copilotkit/vue/v2/generative-ui";
import RetryFallback from "./components/RetryFallback.vue";
import { shopUI } from "./shop-ui";

function onError(info: GenerativeUIErrorInfo) {
  console.warn(info.kind, info.surfaceId, info.error.message);
}
</script>

<template>
  <!-- CHANGED: doc runtime-url="/api/copilotkit" 404s on Vite; harness runtime 8270, /surfaces prefix = HttpAgent to the MS Agent Framework agent on 8272 /genui-components (backend/b_genui_components.py). -->
  <CopilotKitProvider
    runtime-url="http://localhost:8270/surfaces/api/copilotkit"
    :generativeUI="{ ui: shopUI, errorBoundary: { onError, fallback: RetryFallback } }"
  >
    <slot />
  </CopilotKitProvider>
</template>
