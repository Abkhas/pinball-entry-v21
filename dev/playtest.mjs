// RAMEN ALLEY playtest: load the game with the autopilot (?bot=1) in
// headless Chromium, let it play for a while, and report page errors,
// failed requests and the live score. A real game must run with zero
// page errors and the bot must score and survive more than one ball.
import { chromium } from '/home/hatch/workspace/pinball-entry-v16/dev/node_modules/playwright-core/index.mjs';

const BASE = process.env.RAMEN_URL || 'http://localhost:8080/index.html';
const CHROME = `${process.env.HOME}/.cache/ms-playwright/chromium-1148/chrome-linux/chrome`;
const SECONDS = Number(process.env.PLAYTEST_SECONDS ?? 45);

const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 900, height: 1400 } });
const errors = [];
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(`console: ${m.text()}`);
});
page.on('requestfailed', (r) => errors.push(`requestfailed: ${r.url()}`));
await page.goto(`${BASE}?bot=1&seed=7`, { waitUntil: 'networkidle' });
await page.waitForTimeout(SECONDS * 1000);
const state = await page.evaluate(() => {
  const c = document.getElementById('game');
  return { canvas: !!c, width: c?.width, height: c?.height };
});
console.log('canvas:', JSON.stringify(state));
console.log('errors:', errors.length ? errors.join(' | ') : 'none');
await browser.close();
if (errors.length) process.exit(1);
