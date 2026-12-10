<script setup lang="ts">
// ADDED: "Call it in a component inside CopilotKitProvider": the two hook components inside the provider,
// the app's cart next to a chat, so a click on the card's button shows in the app.
import { CopilotChat } from "@copilotkit/vue/v2";
import App from "./App.vue";
import CartFunctions from "./CartFunctions.vue";
import CartState from "./CartState.vue";
import { useCartStore } from "./cart-store";

const cart = useCartStore();
</script>

<template>
  <App>
    <CartState />
    <CartFunctions />
    <div style="display: flex; flex-direction: column; height: 100vh">
      <header data-cart style="padding: 0.75rem 1rem; border-bottom: 1px solid #ddd">
        Cart: {{ cart.items.reduce((n, i) => n + i.quantity, 0) }} item(s)
      </header>
      <div style="flex: 1; min-height: 0"><CopilotChat /></div>
    </div>
  </App>
</template>
