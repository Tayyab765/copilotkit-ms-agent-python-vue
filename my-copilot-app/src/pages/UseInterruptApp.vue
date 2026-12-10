<script setup lang="ts">
// doc (Pausing the Agent for Input, "Provider setup"): src/App.vue, verbatim apart from HARNESS lines.
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import MeetingTool from "../components/interact/interrupt/MeetingTool.vue"; // HARNESS: path (doc: ./components/MeetingTool.vue)
</script>

<template>
  <!-- HARNESS: runtime-url -> harness runtime 8270 (doc: /api/copilotkit). The page shows no agent ("The backend
       instructs the model to call it", no code): "default" = the quickstart agent on 8271 -->
  <CopilotKitProvider runtime-url="http://localhost:8270/api/copilotkit">
    <MeetingTool />
  </CopilotKitProvider>
</template>
