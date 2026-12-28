<script setup lang="ts">
// ADDED: the page gives no provider; the one from Catalogs (`:generativeUI="{ ui: shopUI }"`), with <slot />.
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import { shopUI } from "./shop-ui";
</script>

<template>
  <!-- CHANGED: harness runtime 8270, /state-and-actions prefix = HttpAgent to the MS Agent Framework agent on 8272 /genui-components (backend/b_genui_components.py). -->
  <CopilotKitProvider runtime-url="http://localhost:8270/state-and-actions/api/copilotkit" :generativeUI="{ ui: shopUI }">
    <slot />
  </CopilotKitProvider>
</template>
