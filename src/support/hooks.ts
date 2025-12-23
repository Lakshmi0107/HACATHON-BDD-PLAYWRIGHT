import { Before, After, setDefaultTimeout } from "@cucumber/cucumber";
import { BrowserManager } from "./browserManager";

// Increase default timeout for hooks and steps (ms)
setDefaultTimeout(30000);

Before(async function () {
  const headless = this.parameters?.headless !== false;
  const { browser, context, page } = await BrowserManager.create(headless);
  this.browser = browser;
  this.context = context;
  this.page = page;
});

After(async function () {
  if (this.browser) {
    await BrowserManager.close(this.browser);
    this.browser = undefined;
    this.context = undefined;
    this.page = undefined;
  }
});
