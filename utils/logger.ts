import { Page } from "@playwright/test";
import * as fs from "fs";
import * as path from "path";

type LogLevel = "INFO" | "WARN" | "ERROR" | "DEBUG" | "PASS" | "FAIL";

class Logger {
  private logDir: string;
  private testName: string;
  private logFile: string;

  constructor(testName: string = "default") {
    this.testName = testName;
    this.logDir = path.join(process.cwd(), "logs");
    
    // Create logs directory if it doesn't exist
    if (!fs.existsSync(this.logDir)) {
      fs.mkdirSync(this.logDir, { recursive: true });
    }

    // Create log file with timestamp in a clean, sortable format
    const now = new Date();
    const timestamp = now.toISOString();
    const formattedTimestamp = `${timestamp.slice(0, 10)}_${timestamp.slice(11, 19).replace(/:/g, "")}`;
    this.logFile = path.join(this.logDir, `${testName}_${formattedTimestamp}.log`);
  }

  private formatLog(level: LogLevel, message: string, data?: any): string {
    const timestamp = new Date().toISOString();
    const dataStr = data ? `\n${JSON.stringify(data, null, 2)}` : "";
    return `[${timestamp}] [${level}] ${message}${dataStr}`;
  }

  private writeLog(level: LogLevel, message: string, data?: any): void {
    const logMessage = this.formatLog(level, message, data);
    
    // Write to file
    fs.appendFileSync(this.logFile, logMessage + "\n");
    
    // Console output with colors
    const colors = {
      INFO: "\x1b[36m",    // Cyan
      WARN: "\x1b[33m",    // Yellow
      ERROR: "\x1b[31m",   // Red
      DEBUG: "\x1b[35m",   // Magenta
      PASS: "\x1b[32m",    // Green
      FAIL: "\x1b[41m",    // Red background
      RESET: "\x1b[0m"
    };

    console.log(`${colors[level]}${logMessage}${colors.RESET}`);
  }

  info(message: string, data?: any): void {
    this.writeLog("INFO", message, data);
  }

  warn(message: string, data?: any): void {
    this.writeLog("WARN", message, data);
  }

  error(message: string, data?: any): void {
    this.writeLog("ERROR", message, data);
  }

  debug(message: string, data?: any): void {
    this.writeLog("DEBUG", message, data);
  }

  pass(message: string, data?: any): void {
    this.writeLog("PASS", message, data);
  }

  fail(message: string, data?: any): void {
    this.writeLog("FAIL", message, data);
  }

  async captureScreenshot(page: Page, screenshotName: string): Promise<void> {
    try {
      const screenshotDir = path.join(process.cwd(), "screenshots");
      if (!fs.existsSync(screenshotDir)) {
        fs.mkdirSync(screenshotDir, { recursive: true });
      }

      const timestamp = new Date().toISOString();
      const formattedTimestamp = `${timestamp.slice(0, 10)}_${timestamp.slice(11, 19).replace(/:/g, "")}`;
      const screenshotPath = path.join(
        screenshotDir,
        `${screenshotName}_${formattedTimestamp}.png`
      );

      await page.screenshot({ path: screenshotPath, fullPage: true });
      this.info(`Screenshot captured`, { path: screenshotPath });
    } catch (error) {
      this.error(`Failed to capture screenshot`, { error: String(error) });
    }
  }

  getLogFilePath(): string {
    return this.logFile;
  }

  async capturePageState(page: Page, stateName: string): Promise<void> {
    try {
      const pageTitle = await page.title();
      const pageUrl = page.url();
      const htmlContent = await page.content();

      const stateDir = path.join(process.cwd(), "page-states");
      if (!fs.existsSync(stateDir)) {
        fs.mkdirSync(stateDir, { recursive: true });
      }

      const timestamp = new Date().toISOString();
      const formattedTimestamp = `${timestamp.slice(0, 10)}_${timestamp.slice(11, 19).replace(/:/g, "")}`;
      const statePath = path.join(stateDir, `${stateName}_${formattedTimestamp}.html`);

      fs.writeFileSync(statePath, htmlContent);
      
      this.info(`Page state captured`, {
        name: stateName,
        title: pageTitle,
        url: pageUrl,
        filePath: statePath
      });
    } catch (error) {
      this.error(`Failed to capture page state`, { error: String(error) });
    }
  }

  logTestStart(testName: string): void {
    this.info(`========== TEST START: ${testName} ==========`);
  }

  logTestEnd(testName: string, status: "PASS" | "FAIL"): void {
    this.info(`========== TEST END: ${testName} - ${status} ==========`);
  }
}

export { Logger, LogLevel };
