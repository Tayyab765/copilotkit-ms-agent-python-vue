// ADDED: the page's "After" catalog uses z, Airport and Arrow without importing or defining them.
import { z } from "zod";
import Airport from "./components/Airport.vue";
import Arrow from "./components/Arrow.vue";
// --- doc ("Convert a custom catalog", After) ---
import {
  createGenerativeUI,
  standardUI,
} from "@copilotkit/vue/v2/generative-ui";

export const appUI = createGenerativeUI({
  id: "acme/flights@1",
  extends: [standardUI],
  components: {
    Airport: {
      component: Airport,
      description: "An airport by IATA code, with its city under it.",
      props: z.object({ code: z.string(), city: z.string() }),
    },
    Arrow: { component: Arrow, description: "An arrow between two airports." },
  },
});
