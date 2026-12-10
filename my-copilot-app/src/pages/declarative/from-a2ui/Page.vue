<script setup lang="ts">
// ADDED: the page's provider renders <slot />; a chat inside it, as on Components and surfaces (step 3).
import { CopilotChat } from "@copilotkit/vue/v2";
import App from "./App.vue";
</script>

<template>
  <App>
    <div style="height: 100vh"><CopilotChat /></div>
  </App>
</template>
