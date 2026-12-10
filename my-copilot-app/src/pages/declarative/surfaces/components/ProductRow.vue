<script setup lang="ts">
// ADDED: FeaturedProducts.vue imports ./ProductRow.vue (the fallback, "your own row"), which the page never shows.
import type { Product } from "../product";

defineProps<{ products: Product[] }>();
</script>

<template>
  <ul style="display: flex; gap: 1rem; list-style: none; padding: 0">
    <li v-for="p in products" :key="p.id" style="border: 1px solid #ddd; border-radius: 8px; padding: 1rem">
      <strong>{{ p.name }}</strong>
      <div>{{ "$" + p.price }}</div>
    </li>
  </ul>
</template>
