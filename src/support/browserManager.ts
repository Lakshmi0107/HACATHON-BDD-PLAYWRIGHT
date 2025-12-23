import { chromium } from "playwright";
import type { Browser, BrowserContext, Page } from "playwright";

export type BrowserInstance = {
  browser: Browser;
  context: BrowserContext;
  page: Page;
};

export class BrowserManager {
  static async create(headless = true): Promise<BrowserInstance> {
    const browser = await chromium.launch({ headless });
    const context = await browser.newContext();
    const page = await context.newPage();
    return { browser, context, page };
  }

  static async close(browser?: Browser): Promise<void> {
    if (browser) await browser.close();
  }
}
