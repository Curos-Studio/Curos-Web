import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
const dir = fileURLToPath(new URL('.', import.meta.url));
const jobs = [['cover-1-hero',1280,720],['cover-2-inside',1280,720],['cover-3-how',1280,720],['cover-4-terminal',1280,720],['thumbnail',600,600]];
const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
for (const [name, w, h] of jobs) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await page.goto('file://' + dir + name + '.html');
  await page.evaluate(() => document.fonts.ready);
  const fonts = await page.evaluate(() => [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family + ' ' + f.weight));
  // overflow check: any element whose content is wider/taller than its box, or that leaves the frame
  const issues = await page.evaluate(() => {
    const out = []; const fr = document.querySelector('.frame').getBoundingClientRect();
    for (const el of document.querySelectorAll('.frame *')) {
      const r = el.getBoundingClientRect(); if (!r.width) continue;
      if (el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).display !== 'inline') out.push('x-overflow: ' + el.className + ' ' + el.textContent.slice(0, 30));
      if (el.scrollHeight > el.clientHeight + 1 && getComputedStyle(el).display !== 'inline') out.push('y-overflow: ' + el.className + ' ' + el.textContent.slice(0, 30));
      if (r.right > fr.right - 40 || r.bottom > fr.bottom - 40 || r.left < 40 || r.top < 40) out.push('near edge: ' + el.tagName + '.' + el.className + ' ' + Math.round(r.right) + 'x' + Math.round(r.bottom));
    }
    return out;
  });
  await page.screenshot({ path: dir + name + '.png' });
  console.log(name, '| fonts:', fonts.join(', '), '| issues:', issues.length ? issues.join('; ') : 'none');
  await page.close();
}
await browser.close();
