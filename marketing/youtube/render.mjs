import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
const dir = fileURLToPath(new URL('.', import.meta.url));
const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
const page = await browser.newPage({ viewport: { width: 2560, height: 1440 }, deviceScaleFactor: 1 });
await page.goto('file://' + dir + 'banner.html');
await page.evaluate(() => document.fonts.ready);
const check = await page.evaluate(() => {
  const s = document.querySelector('.safe').getBoundingClientRect(); const out = [];
  for (const el of document.querySelectorAll('.copy, .copy *')) { const r = el.getBoundingClientRect();
    if (r.left < s.left - 1 || r.right > s.right + 1 || r.top < s.top - 1 || r.bottom > s.bottom + 1) out.push(el.className + ' ' + [r.left, r.top, r.right, r.bottom].map(Math.round)); }
  return out;
});
console.log('outside safe area:', check.length ? check.join('; ') : 'none');
await page.screenshot({ path: dir + 'banner.png' });
await page.evaluate(() => document.body.classList.add('dbg'));
await page.screenshot({ path: '/private/tmp/claude-501/s/886198855805/scratchpad/banner-safe.png' });
await browser.close();
