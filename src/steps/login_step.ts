import { Given, Then } from "@cucumber/cucumber";
import { chromium } from "playwright";
import type { Browser, Page } from "playwright";
import * as assert from "assert";

let browser: Browser | undefined;
let page: Page | undefined;

Given("I open google", async function () {
  browser = await chromium.launch({ headless: false });
  page = await browser.newPage();
  await page.goto("https://www.google.com");
});

Then("I should see title contains {string}", async function (text: string) {
  if (!page) throw new Error("Page is not initialized");
  const title = await page.title();
  assert.match(title, new RegExp(text));
  if (browser) await browser.close();
});



