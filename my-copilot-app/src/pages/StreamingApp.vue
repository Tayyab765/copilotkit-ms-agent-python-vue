<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import StreamingDocument from "../components/interact/streaming/StreamingDocument.vue"; // HARNESS: path (doc: ./components/StreamingDocument.vue)
</script>

<template>
  <!-- HARNESS: runtime-url -> harness runtime 8270 /shared-state-streaming (doc: /api/copilotkit), the page's shared_state_streaming.py agent (backend/c_shared_state_streaming.py) on 8272 -->
  <CopilotKitProvider runtime-url="http://localhost:8270/shared-state-streaming/api/copilotkit">
    <StreamingDocument />
    <CopilotChat agent-id="writer" />
  </CopilotKitProvider>
</template>
