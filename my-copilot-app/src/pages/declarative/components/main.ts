import { createApp } from "vue";
import { GenerativeUIChart } from "@copilotkit/vue/v2/generative-ui/chart";
import { GenerativeUIMap } from "@copilotkit/vue/v2/generative-ui/map";
import App from "../../../App.vue"; // CHANGED: doc "./App.vue"; this file sits in the page folder, the harness router is src/App.vue
import "@copilotkit/vue/styles.css";

createApp(App).use(GenerativeUIChart).use(GenerativeUIMap).mount("#app");
