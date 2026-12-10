// HARNESS: one Vite app for every page, so one entry. The Declarative pages (Components and surfaces and its
// sub-pages) start from that page's own app entry, step 3 "Turn on generative UI" (with the chart and map plugins):
// ./pages/declarative/components/main.ts. Every other route uses the quickstart's main.ts: ./main.quickstart.ts.
import { DECLARATIVE_ROUTES } from "./pages/declarative/routes";

if (DECLARATIVE_ROUTES.includes(location.pathname.replace(/\/$/, ""))) import("./pages/declarative/components/main");
else import("./main.quickstart");
