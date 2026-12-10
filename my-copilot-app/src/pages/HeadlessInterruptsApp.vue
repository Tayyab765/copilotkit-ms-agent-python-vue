<script setup lang="ts">
// doc (Headless Interrupts, "Provider setup"): src/App.vue, verbatim apart from HARNESS lines.
// The page's files sit where its imports put them: src/approval-store.ts, src/components/ApprovalBridge.vue,
// src/components/HeadlessApprovalPanel.vue (this file is src/pages/, hence the ../ path).
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import HeadlessApprovalPanel from "../components/HeadlessApprovalPanel.vue"; // HARNESS: path (doc: ./components/HeadlessApprovalPanel.vue)
</script>

<template>
  <!-- HARNESS: runtime-url -> harness runtime 8270 (doc: /api/copilotkit). The page shows no agent: "default" =
       the quickstart agent on 8271 -->
  <CopilotKitProvider runtime-url="http://localhost:8270/api/copilotkit">
    <HeadlessApprovalPanel />
    <CopilotChat />
  </CopilotKitProvider>
</template>
