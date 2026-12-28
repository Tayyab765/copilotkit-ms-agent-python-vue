/**
 * Page group "declarative": the Declarative generative UI pages (Components and surfaces and its sub-pages).
 * They sit in the Microsoft Agent Framework sidebar (https://docs.copilotkit.ai/ms-agent-python, Generative UI > Declarative) with a Vue tab,
 * not under /vue/ms-agent-python, so docPath is a full URL. Each route runs on the MS Agent Framework runtime (server.agents.ts 8270, HttpAgent to the context-passing agent on 8272 /genui-components, backend/b_genui_components.py, FINDINGS.md #19): the page's own path for an
 * existing setup ("Do step 3 only ... Your agent must pass the run's tools and context to its model"), not the
 * BuiltInAgent of its step 2.
 */
import { type PageDefinition } from '../core/types';

const D = 'my-copilot-app/src/pages/declarative';
const DOC = 'https://docs.copilotkit.ai/ms-agent-python/generative-ui';
const AGENT = { filePath: 'backend/b_genui_components.py', startLine: 1, endLine: 25 };

export const PAGES_DECLARATIVE: PageDefinition[] = [
  {
    id: 'components', name: 'Components and surfaces (Vue)', videoName: 'Components', videoFile: '24-Components',
    docPath: `${DOC}/components`, route: '/components',
    ideFile: `${D}/components/App.vue`, startLine: 1, endLine: 18,
    extraTabs: [{ filePath: `${D}/components/main.ts`, startLine: 1, endLine: 7 }, AGENT],
    prompt: 'Compare the Starter, Team, and Enterprise plans in a table',
    // The doc's prompt verbatim; the agent asks which product first (FINDINGS.md), so the reader answers it.
    prompts: ['Compare the Starter, Team, and Enterprise plans in a table', 'Any example plans are fine: make up the prices, seats and support, and render it with generative UI.'],
    waitAfterPromptMs: 5000,
    expectUi: [{ name: 'plans-table', selector: '.a2ui-surface table, [data-generative-ui-surface] table' }],
  },
  {
    id: 'surfaces', name: 'Surfaces (Vue)', videoName: 'Surfaces', videoFile: '25-Surfaces',
    docPath: `${DOC}/components/surfaces`, route: '/surfaces',
    ideFile: `${D}/surfaces/components/FeaturedProducts.vue`, startLine: 1, endLine: 19,
    extraTabs: [{ filePath: `${D}/surfaces/App.vue`, startLine: 1, endLine: 20 }, AGENT],
    prompt: 'Show me cheap running shoes',
    // The doc's prompt verbatim; the agent has no product source and asks for details (FINDINGS.md), so the reader gives products.
    prompts: ['Show me cheap running shoes', 'Use these example products: Road Runner $49, Trail Lite $59, City Jog $39 (imageUrl empty).'],
    waitAfterPromptMs: 5000,
    expectUi: [{ name: 'featured-cards', selector: 'main [data-generative-ui-surface] article' }],
  },
  {
    id: 'catalogs', name: 'Catalogs (Vue)', videoName: 'Catalogs', videoFile: '26-Catalogs',
    docPath: `${DOC}/components/catalogs`, route: '/catalogs',
    ideFile: `${D}/catalogs/shop-ui.ts`, startLine: 1, endLine: 21,
    extraTabs: [{ filePath: `${D}/catalogs/components/ProductCard.vue`, startLine: 1, endLine: 11 }, { filePath: `${D}/catalogs/App.vue`, startLine: 1, endLine: 12 }],
    prompt: 'Show these running shoes as product cards in a product grid: Road Runner $49, Trail Lite $59, City Jog $39 (imageUrl empty).',
    waitAfterPromptMs: 5000,
    expectUi: [{ name: 'product-cards', selector: 'article h4' }],
  },
  {
    id: 'standard-catalog', name: 'Standard catalog (Vue)', videoName: 'StandardCatalog', videoFile: '27-StandardCatalog',
    docPath: `${DOC}/components/standard-catalog`, route: '/standard-catalog',
    ideFile: `${D}/standard-catalog/App.vue`, startLine: 1, endLine: 11,
    extraTabs: [AGENT],
    prompt: 'Show Mercury, Venus, Earth and Mars in a table with their diameter in km.',
    waitAfterPromptMs: 5000,
    expectUi: [{ name: 'planets-table', selector: '.a2ui-surface table, [data-generative-ui-surface] table' }],
  },
  {
    id: 'state-and-actions', name: 'State and actions (Vue)', videoName: 'StateAndActions', videoFile: '28-StateAndActions',
    docPath: `${DOC}/components/state-and-actions`, route: '/state-and-actions',
    ideFile: `${D}/state-and-actions/shop-ui.ts`, startLine: 1, endLine: 33,
    extraTabs: [{ filePath: `${D}/state-and-actions/components/ProductCard.vue`, startLine: 1, endLine: 27 }, { filePath: `${D}/state-and-actions/CartFunctions.vue`, startLine: 1, endLine: 11 }],
    prompt: 'Show me a product card for the Trail Runner shoe, product id trail-runner.',
    waitAfterPromptMs: 5000,
    expectUi: [
      { name: 'card-in-cart', selector: 'article [data-in-cart]', text: 'In cart: 1' },
      { name: 'app-cart', selector: '[data-cart]', text: 'Cart: 1' },
    ],
  },
  {
    id: 'theming', name: 'Theming (Vue)', videoName: 'Theming', videoFile: '29-Theming',
    docPath: `${DOC}/components/theming`, route: '/theming',
    ideFile: `${D}/theming/App.vue`, startLine: 1, endLine: 17,
    extraTabs: [AGENT],
    prompt: 'Show a card with a short title, one sentence of text and a primary button labeled Buy now.',
    waitAfterPromptMs: 5000,
    expectUi: [{ name: 'themed-button', selector: '.a2ui-surface button' }],
  },
  {
    id: 'transports', name: 'Transports (Vue)', videoName: 'Transports', videoFile: '30-Transports',
    docPath: `${DOC}/components/transports`, route: '/transports',
    ideFile: `${D}/transports/App.vue`, startLine: 1, endLine: 12,
    extraTabs: [{ filePath: 'my-copilot-app/server.agents.ts', startLine: 73, endLine: 75 }, AGENT],
    prompt: 'Compare the Starter, Team, and Enterprise plans in a table',
    // The doc's prompt verbatim; the agent asks which product first (FINDINGS.md), so the reader answers it.
    prompts: ['Compare the Starter, Team, and Enterprise plans in a table', 'Any example plans are fine: make up the prices, seats and support, and render it with generative UI.'],
    waitAfterPromptMs: 5000,
    expectUi: [{ name: 'plans-table', selector: '.a2ui-surface table, [data-generative-ui-surface] table' }],
  },
  {
    id: 'markdown-mode', name: 'Markdown mode (Vue)', videoName: 'MarkdownMode', videoFile: '31-MarkdownMode',
    docPath: `${DOC}/components/markdown-mode`, route: '/markdown-mode',
    ideFile: `${D}/markdown-mode/App.vue`, startLine: 1, endLine: 11,
    extraTabs: [AGENT],
    prompt: 'Give me a plan estimator I can play with: a slider for seats from 1 to 50 and the monthly price at $29 per seat.',
    waitAfterPromptMs: 5000,
    expectUi: [{ name: 'estimator-slider', selector: '.a2ui-surface input[type="range"]' }],
  },
  {
    id: 'from-a2ui', name: 'Adopt from A2UI (Vue)', videoName: 'FromA2UI', videoFile: '32-FromA2UI',
    docPath: `${DOC}/components/from-a2ui`, route: '/from-a2ui',
    ideFile: `${D}/from-a2ui/app-ui.ts`, startLine: 1, endLine: 22,
    extraTabs: [{ filePath: `${D}/from-a2ui/App.vue`, startLine: 1, endLine: 12 }],
    prompt: 'Show my flight from SFO (San Francisco) to JFK (New York): the two airports with an arrow between them.',
    waitAfterPromptMs: 5000,
    expectUi: [{ name: 'airports', selector: '[data-airport]' }],
  },
];
