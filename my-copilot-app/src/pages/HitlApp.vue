<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
// HARNESS: the HITL overview shows MeetingApproval.vue only ("Mount the registration component beneath CopilotKitProvider"); provider + chat from the quickstart.
import MeetingApproval from "../components/interact/hitl/MeetingApproval.vue";
</script>

<template>
  <!-- HARNESS: runtime-url -> harness runtime 8270 /hitl (the page's agent/src/agent.py, backend/c_hitl.py, served by backend/pages.py on 8272) -->
  <CopilotKitProvider runtime-url="http://localhost:8270/hitl/api/copilotkit">
    <MeetingApproval />
    <CopilotChat />
  </CopilotKitProvider>
</template>
