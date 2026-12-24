// Opt-in screenshots for `run.mjs --visual`: start the built app, capture the
// task's route in every theme at desktop + phone widths. No scoring.
//
// Needs Playwright (preferred) or Puppeteer resolvable from bench/. Neither is
// a repo dependency; install one without touching package.json:
//   npm i --no-save --prefix bench playwright && npx --prefix bench playwright install chromium
import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { createServer } from "node:net";
import { join } from "node:path";

export const THEMES = ["dark", "orange", "metal", "nvg", "light"];
export const WIDTHS = [
  { width: 1280, height: 800 },
  { width: 390, height: 844 },
];

/** Resolve a browser driver up front so `--visual` fails before any run starts. */
export async function loadDriver() {
  try {
    const { chromium } = await import("playwright");
    return {
      name: "playwright",
      async launch() {
        const browser = await chromium.launch();
        return {
          async shot(url, theme, size, file) {
            const page = await browser.newPage({ viewport: size });
            await page.addInitScript((t) => localStorage.setItem("manhart-theme", t), theme);
            await page.goto(url, { waitUntil: "networkidle" });
            await page.evaluate((t) => { document.documentElement.dataset.theme = t; }, theme);
            await page.waitForTimeout(400);
            await page.screenshot({ path: file, fullPage: true });
            await page.close();
          },
          close: () => browser.close(),
        };
      },
    };
  } catch {}
  try {
    const puppeteer = (await import("puppeteer")).default;
    return {
      name: "puppeteer",
      async launch() {
        const browser = await puppeteer.launch();
        return {
          async shot(url, theme, size, file) {
            const page = await browser.newPage();
            await page.setViewport(size);
            await page.evaluateOnNewDocument((t) => localStorage.setItem("manhart-theme", t), theme);
            await page.goto(url, { waitUntil: "networkidle0" });
            await page.evaluate((t) => { document.documentElement.dataset.theme = t; }, theme);
            await new Promise((r) => setTimeout(r, 400));
            await page.screenshot({ path: file, fullPage: true });
            await page.close();
          },
          close: () => browser.close(),
        };
      },
    };
  } catch {}
  throw new Error(
    "--visual needs Playwright or Puppeteer. Install without touching package.json:\n" +
      "  npm i --no-save --prefix bench playwright && npx --prefix bench playwright install chromium",
  );
}

const freePort = () =>
  new Promise((resolve, reject) => {
    const srv = createServer();
    srv.once("error", reject);
    srv.listen(0, () => {
      const { port } = srv.address();
      srv.close(() => resolve(port));
    });
  });

async function waitForServer(url, timeoutMs = 60_000) {
  const until = Date.now() + timeoutMs;
  while (Date.now() < until) {
    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 300));
    }
  }
  throw new Error(`server didn't answer at ${url} within ${timeoutMs / 1000}s`);
}

/** `next start` the built app in `dir`, screenshot `route` into `outDir`; returns the files written. */
export async function screenshots(driver, dir, route, outDir) {
  const port = await freePort();
  const server = spawn(join(dir, "node_modules", ".bin", "next"), ["start", "-p", String(port)], {
    cwd: dir,
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
    stdio: "ignore",
  });
  const files = [];
  let browser;
  try {
    const url = `http://localhost:${port}${route}`;
    await waitForServer(url);
    mkdirSync(outDir, { recursive: true });
    browser = await driver.launch();
    for (const theme of THEMES) {
      for (const size of WIDTHS) {
        const file = join(outDir, `${theme}-${size.width}.png`);
        await browser.shot(url, theme, size, file);
        files.push(file);
      }
    }
  } finally {
    await browser?.close();
    server.kill();
  }
  return files;
}
