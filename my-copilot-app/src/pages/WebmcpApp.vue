<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
// HARNESS: the WebMCP page shows OrderSearch.vue only ("Add the line to a tool inside your CopilotKitProvider"); provider + chat from the quickstart.
import OrderSearch from "../components/interact/webmcp/OrderSearch.vue";
</script>

<template>
  <!-- HARNESS: runtime-url -> harness runtime 8270, quickstart agent on 8271 -->
  <CopilotKitProvider runtime-url="http://localhost:8270/api/copilotkit">
    <OrderSearch />
    <CopilotChat />
  </CopilotKitProvider>
</template>
