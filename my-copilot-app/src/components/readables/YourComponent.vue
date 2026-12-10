<script setup lang="ts">
// ADDED: the Readables page's only frontend code is React (YourComponent.tsx, @copilotkit/react-core/v2,
// useState; kept verbatim in src/doc-verbatim/YourComponent.tsx.txt). Vue translation: same data, same
// useAgentContext call from @copilotkit/vue/v2.
import { ref } from "vue";
import { useAgentContext } from "@copilotkit/vue/v2";

// Create colleagues state with some sample data
const colleagues = ref([
  { id: 1, name: "John Doe", role: "Developer" },
  { id: 2, name: "Jane Smith", role: "Designer" },
  { id: 3, name: "Bob Wilson", role: "Product Manager" },
]);

// Define Copilot readable state
useAgentContext({
  description: "The current user's colleagues",
  value: colleagues,
});
</script>

<template>
  <!-- Your custom UI component -->
  <ul>
    <li v-for="c in colleagues" :key="c.id">{{ c.name }} ({{ c.role }})</li>
  </ul>
</template>
