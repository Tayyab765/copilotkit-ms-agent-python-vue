<script setup lang="ts">
// ADDED: the page's catalog lists an Airport component it never shows. Props from its schema: { code, city }.
defineProps<{ code: string; city: string }>();
</script>

<template>
  <div data-airport style="text-align: center; padding: 0.5rem 1rem">
    <div style="font-size: 1.75rem; font-weight: 700">{{ code }}</div>
    <div style="opacity: 0.7">{{ city }}</div>
  </div>
</template>
