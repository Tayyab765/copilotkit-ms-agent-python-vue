<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import { standardUI } from "@copilotkit/vue/v2/generative-ui";
</script>

<template>
  <!-- CHANGED: doc http://localhost:8200/api/copilotkit (its BuiltInAgent server.ts, step 2). The page's own path for an existing setup
       ("Already have CopilotKit running? Do step 3 only ... Your agent must pass the run's tools and context to its model") is used instead:
       harness runtime 8270, /components prefix = HttpAgent to the MS Agent Framework agent on 8272 /genui-components (backend/b_genui_components.py). -->
  <CopilotKitProvider
    runtime-url="http://localhost:8270/components/api/copilotkit"
    :generativeUI="{ ui: standardUI }"
  >
    <div style="height: 100vh">
      <CopilotChat />
    </div>
  </CopilotKitProvider>
</template>
