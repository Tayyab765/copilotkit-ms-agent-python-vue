// ADDED: both hook snippets import `useCartStore` from "./cart-store" (`cart.items`, `cart.addItem(productId, quantity)`),
// which the page never shows. A minimal reactive store with exactly those two members.
import { reactive } from "vue";

const cart = reactive({
  items: [] as { productId: string; quantity: number }[],
  addItem(productId: string, quantity: number) {
    const item = cart.items.find((i) => i.productId === productId);
    if (item) item.quantity += quantity;
    else cart.items.push({ productId, quantity });
  },
});

export const useCartStore = () => cart;
