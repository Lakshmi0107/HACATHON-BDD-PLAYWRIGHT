import { setWorldConstructor } from "@cucumber/cucumber";
import type { Browser, BrowserContext, Page } from "playwright";

type WorldParameters = {
  headless?: boolean;
  [key: string]: any;
};

export class CustomWorld {
  browser?: Browser;
  context?: BrowserContext;
  page?: Page;
  parameters: WorldParameters;

  constructor({ parameters }: { parameters: WorldParameters }) {
    this.parameters = parameters || {};
  }
}

setWorldConstructor(CustomWorld as any);
