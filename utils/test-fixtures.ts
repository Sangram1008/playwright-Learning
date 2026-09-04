import { Page, test as base } from "@playwright/test";
import { Logger } from "./logger";

// Extend test with logger
const test = base.extend<{ logger: Logger }>({
  logger: async ({ }, use) => {
    const logger = new Logger();
    await use(logger);
  },
});

export { test };
export { Logger };
