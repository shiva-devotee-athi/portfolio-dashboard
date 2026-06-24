import type { Browser, Page } from "puppeteer";


export interface GoogleFundamentals {
  peTtm: number | null;
  eps: number | null;
}

const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
  "(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";

let browserPromise: Promise<Browser> | null = null;

async function getBrowser(): Promise<Browser> {
  if (!browserPromise) {
    const puppeteer = (await import("puppeteer")).default;
    browserPromise = puppeteer.launch({
      headless: true,
      args: [
        "--no-sandbox",
        "--disable-setuid-sandbox",
        "--disable-dev-shm-usage",
        "--disable-blink-features=AutomationControlled",
      ],
    });
  }
  return browserPromise;
}

export async function getPEandEarnings(
  symbol: string,
): Promise<GoogleFundamentals> {
  const browser = await getBrowser();
  const page = await browser.newPage();
  try {
    await page.setUserAgent(USER_AGENT);
    await page.setViewport({ width: 1280, height: 800 });
    await jitter();

    const url = `https://www.google.com/finance/quote/${symbol}:NSE`;
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 15_000 });

    // The stats block lists label/value pairs; wait for it to populate.
    await page
      .waitForFunction(
        () => document.body.innerText.includes("P/E ratio"),
        { timeout: 8_000 },
      )
      .catch(() => undefined);

    const fundamentals = await extractFundamentals(page);
    return fundamentals;
  } finally {
    await page.close();
  }
}

async function extractFundamentals(page: Page): Promise<GoogleFundamentals> {
  return page.evaluate(() => {
    const readByLabel = (label: string): number | null => {
      const nodes = Array.from(document.querySelectorAll("div, span"));
      const labelNode = nodes.find(
        (n) => n.textContent?.trim() === label,
      );
      const valueText =
        labelNode?.parentElement?.querySelector(
          ":scope > div:last-child",
        )?.textContent ?? labelNode?.nextElementSibling?.textContent;
      if (!valueText) return null;
      const cleaned = valueText.replace(/[,%₹$\s]/g, "");
      const value = Number.parseFloat(cleaned);
      return Number.isFinite(value) ? value : null;
    };

    return {
      peTtm: readByLabel("P/E ratio"),
      eps: readByLabel("EPS"),
    };
  });
}

function jitter(): Promise<void> {
  const ms = 300 + Math.floor(Math.random() * 900);
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function closeBrowser(): Promise<void> {
  if (browserPromise) {
    const browser = await browserPromise;
    await browser.close();
    browserPromise = null;
  }
}
