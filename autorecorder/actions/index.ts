/**
 * Page id -> action. Pages not listed run the standard prompt-and-reply take.
 * Microsoft Agent Framework (Python) + Vue. Only working pages are filmed; a take that fails is not delivered.
 */
import { type ActionContext, type PageActionHandler, type PageRecordConfig } from '../core/types';
import { runStandardAction } from '../core/actions';
import { type Page } from 'playwright';

import { waitForPageReady } from '../core/page-ready';
import {
  clickThroughAction,
  runCardReplyAction,
  runHeadlessUiAction,
  runRenderingInAppAction,
  runSlotsAction,
  twoTurnSurfaceAction,
} from './ms-agent.actions';

/** Keys are page ids from `config/pages.config.ts`. Doctor flags any orphans. */
export const ACTION_MAP: Record<string, PageActionHandler> = {
  // chat pages
  slots: runSlotsAction,
  'headless-ui': runHeadlessUiAction,
  // generative UI pages
  'tool-based': runCardReplyAction,
  'mcp-apps': runCardReplyAction,
  // interactivity pages
  hitl: clickThroughAction(/Tomorrow at 09:00/, 12_000),
  // the doc's own check steps: click Tomorrow at 09:00 (picker in chat) / Approve (panel outside the chat)
  'use-interrupt': clickThroughAction(/Tomorrow at 09:00/, 12_000),
  'headless-interrupts': clickThroughAction(/^Approve$/, 12_000),
  'governed-actions': clickThroughAction('Approve and run', 12_000),
  'shared-state-rendering': runRenderingInAppAction,
  // Declarative generative UI pages: the agent often answers with the surface and no text, so wait for the surface
  components: twoTurnSurfaceAction('.a2ui-surface table'),
  transports: twoTurnSurfaceAction('.a2ui-surface table'),
  surfaces: twoTurnSurfaceAction('main [data-generative-ui-surface] article'),
  catalogs: runCardReplyAction,
  'standard-catalog': runCardReplyAction,
  theming: runCardReplyAction,
  'from-a2ui': runCardReplyAction,
  // State and actions: "Add to cart" runs the app's addToCart; the bound inCart prop then shows 1
  'state-and-actions': clickThroughAction('Add to cart', 5_000),
};

/** Pages with no standard chat input: wait on what they do have, not the 30s input timeout. */
const READY_SELECTOR: Record<string, string> = {
  'headless-ui': 'input[aria-label="Message"], input, textarea',
  slots: 'button, textarea',
};

export async function executePageAction(
  page: Page,
  config: PageRecordConfig,
  rootPath: string,
  ctx: ActionContext,
): Promise<void> {
  // Vite serves modules lazily, so markup can be on screen before anything is wired to it.
  if (!config.docOnly) await waitForPageReady(page, { label: config.id, inputSelector: READY_SELECTOR[config.id] });

  const handler = ACTION_MAP[config.id] ?? runStandardAction;
  await handler(page, config, rootPath, ctx);
}
