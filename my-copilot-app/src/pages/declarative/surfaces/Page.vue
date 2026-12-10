<script setup lang="ts">
// ADDED: the page shows the target and the provider (with <slot />) but no page around them: a home page with the
// Featured Products row next to a chat, as the page describes ("show me cheap running shoes" swaps the row).
import { CopilotChat } from "@copilotkit/vue/v2";
import App from "./App.vue";
import FeaturedProducts from "./components/FeaturedProducts.vue";
import type { Product } from "./product";

const products: Product[] = [
  { id: "p1", name: "City Backpack", price: 89, imageUrl: "" },
  { id: "p2", name: "Rain Jacket", price: 129, imageUrl: "" },
  { id: "p3", name: "Wool Beanie", price: 25, imageUrl: "" },
];
</script>

<template>
  <App>
    <div style="display: grid; grid-template-columns: 1fr 440px; height: 100vh">
      <main style="padding: 1.5rem; overflow: auto">
        <h2>Featured Products</h2>
        <FeaturedProducts :products="products" />
      </main>
      <CopilotChat />
    </div>
  </App>
</template>
