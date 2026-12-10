// ADDED: imports. The page's snippets use z, createGenerativeUI and ProductCard without importing them.
import { z } from "zod";
import { createGenerativeUI } from "@copilotkit/vue/v2/generative-ui";
import ProductCard from "./components/ProductCard.vue";

// CHANGED: the page gives two separate src/shop-ui.ts snippets for the same ProductCard: "Show live app state"
// (state + bind) and "Run your code on a click" (functions + events). Both are kept verbatim below, merged
// into one catalog, as a reader building the card the page ends on ("shows live cart data, its button runs your code") must.
const cartSchema = z.object({
  items: z.array(z.object({ productId: z.string(), quantity: z.number() })),
});

export const shopUI = createGenerativeUI({
  id: "acme/shop@1",
  state: { cart: cartSchema },
  functions: {
    addToCart: {
      description: "Add a product to the cart",
      parameters: z.object({ productId: z.string(), quantity: z.number().default(1) }),
    },
  },
  components: {
    ProductCard: {
      component: ProductCard,
      props: z.object({ productId: z.string(), name: z.string(), inCart: z.number() }),
      bind: {
        inCart: (state, { productId }) =>
          state.cart.items.find((item) => item.productId === productId)?.quantity ?? 0,
      },
      events: { onAddToCart: {} },
    },
  },
});
