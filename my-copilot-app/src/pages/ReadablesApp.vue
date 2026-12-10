<script setup lang="ts">
// HARNESS: the Readables page shows no provider or chat; provider + chat as on the Vue quickstart.
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import YourComponent from "../components/readables/YourComponent.vue";
</script>

<template>
  <!-- HARNESS: runtime 8270 /readables -> the page's ContextAwareAgent (main.py excerpt, backend/a_app_context.py) on 8272 -->
  <CopilotKitProvider runtime-url="http://localhost:8270/readables/api/copilotkit">
    <YourComponent />
    <CopilotChat />
  </CopilotKitProvider>
</template>
