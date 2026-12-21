import fs from 'node:fs';
import path from 'node:path';

let chromium;
try {
  ({ chromium } = await import('playwright'));
} catch {
  ({ chromium } = await import('file:///C:/Users/HP/.gemini/antigravity/brain/c33c66bf-f950-49b6-ba08-423815fc5dd6/scratch/node_modules/playwright/index.mjs'));
}

const BASE = process.env.CHECK_URL || 'http://localhost:4173';
const WIDTHS = [320, 390, 768, 1024, 1440, 1920];
const HEIGHTS = { 320: 700, 390: 844, 768: 1024, 1024: 768, 1440: 900, 1920: 1080 };

const ROUTES = [
  '/',
  '/projects',
  '/services',
  '/about',
  '/gallery',
  '/blog',
  '/testimonials',
  '/faq',
  '/careers',
  '/contact',
  '/login',
  '/privacy',
  '/terms',
  '/non-existent-page-audit',
];

async function run() {
  let browser;
  try {
    browser = await chromium.launch({ headless: true, channel: 'chrome' });
  } catch {
    browser = await chromium.launch({ headless: true, channel: 'msedge' });
  }

  const failures = [];

  for (const w of WIDTHS) {
    const context = await browser.newContext({ viewport: { width: w, height: HEIGHTS[w] } });
    const page = await context.newPage();

    for (const route of ROUTES) {
      const consoleErrors = [];
      const failedRequests = [];

      const onConsole = (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      };
      const onReqFailed = (req) => {
        const u = req.url();
        if (u.startsWith(BASE) && !u.includes('/api/')) {
          failedRequests.push(`${req.resourceType()}: ${u} (${req.failure()?.errorText || 'failed'})`);
        }
      };
      const onResp = (res) => {
        const u = res.url();
        if (u.startsWith(BASE) && res.status() >= 400 && !u.includes('/api/')) {
          failedRequests.push(`${res.status()} ${u}`);
        }
      };

      page.on('console', onConsole);
      page.on('requestfailed', onReqFailed);
      page.on('response', onResp);

      try {
        await page.goto(BASE + route, { waitUntil: 'domcontentloaded', timeout: 20000 });
        await page.waitForTimeout(1000);
      } catch (e) {
        failures.push(`[${route} @ ${w}px] Navigation error: ${e.message}`);
        page.off('console', onConsole);
        page.off('requestfailed', onReqFailed);
        page.off('response', onResp);
        continue;
      }

      const report = await page.evaluate(() => {
        const vw = window.innerWidth;
        const overflow = document.documentElement.scrollWidth > vw;
        const outOfBounds = [];
        const header = document.querySelector('header');
        const headerRect = header ? header.getBoundingClientRect() : null;
        let headerOverlap = false;

        const els = document.querySelectorAll('main *, footer *, header *');
        for (const el of els) {
          const style = window.getComputedStyle(el);
          if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') continue;
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;
          // Skip intentional decorative orbs
          if (el.closest('[aria-hidden="true"]')) continue;
          if (r.right > vw + 2 || r.left < -2) {
            // Check if inside an intentional horizontal scroller
            const scroller = el.closest('.overflow-x-auto');
            if (!scroller) {
              outOfBounds.push(`${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''} (left=${Math.round(r.left)}, right=${Math.round(r.right)}, vw=${vw})`);
            }
          }
        }

        if (headerRect && headerRect.height > 0) {
          const h1 = document.querySelector('main h1');
          if (h1) {
            const h1Rect = h1.getBoundingClientRect();
            if (h1Rect.top < headerRect.bottom - 2 && h1Rect.bottom > 0) {
              headerOverlap = true;
            }
          }
        }

        // Check fixed/sticky elements overlapping each other
        const fixedSticky = Array.from(document.querySelectorAll('header, nav, div, section, button, a'))
          .filter((el) => {
            const s = window.getComputedStyle(el);
            if (s.display === 'none' || s.visibility === 'hidden') return false;
            return s.position === 'fixed' || s.position === 'sticky';
          })
          .map((el) => ({
            tag: el.tagName.toLowerCase() + (el.id ? '#' + el.id : ''),
            r: el.getBoundingClientRect(),
          }))
          .filter((item) => item.r.width > 0 && item.r.height > 0);

        const fixedOverlaps = [];
        for (let i = 0; i < fixedSticky.length; i++) {
          for (let j = i + 1; j < fixedSticky.length; j++) {
            const a = fixedSticky[i].r;
            const b = fixedSticky[j].r;
            const overlapX = a.left < b.right - 2 && a.right > b.left + 2;
            const overlapY = a.top < b.bottom - 2 && a.bottom > b.top + 2;
            if (overlapX && overlapY && !fixedSticky[i].tag.includes('header') && !fixedSticky[j].tag.includes('header')) {
              fixedOverlaps.push(`${fixedSticky[i].tag} overlaps ${fixedSticky[j].tag}`);
            }
          }
        }

        // Check text clipped by overflow: hidden (scrollHeight > clientHeight + 2)
        const clippedTexts = [];
        for (const el of document.querySelectorAll('main p, main h1, main h2, main h3, main span, footer p')) {
          const s = window.getComputedStyle(el);
          if (s.display === 'none' || s.visibility === 'hidden') continue;
          if ((s.overflowY === 'hidden' || s.overflow === 'hidden') && !s.webkitLineClamp && el.clientHeight > 0) {
            if (el.scrollHeight > el.clientHeight + 3) {
              clippedTexts.push(`${el.tagName.toLowerCase()} (scrollH=${el.scrollHeight} > clientH=${el.clientHeight})`);
            }
          }
        }

        // Check for hard gradient/glow edge: any decorative orb/gradient child extending past section bottom
        const hardEdges = [];
        for (const sec of document.querySelectorAll('main section, footer')) {
          const secRect = sec.getBoundingClientRect();
          for (const child of sec.querySelectorAll('div')) {
            const cs = window.getComputedStyle(child);
            if (cs.position === 'absolute' && (cs.backgroundImage.includes('radial-gradient') || cs.filter.includes('blur'))) {
              const cr = child.getBoundingClientRect();
              if (cr.bottom > secRect.bottom + 4 && cs.maskImage === 'none') {
                hardEdges.push(`${sec.tagName.toLowerCase()} orb extends past bottom`);
              }
            }
          }
        }

        const brokenImgs = Array.from(document.querySelectorAll('img'))
          .filter((img) => {
            const s = window.getComputedStyle(img);
            return s.display !== 'none' && img.complete && img.naturalWidth === 0;
          })
          .map((img) => img.getAttribute('src') || 'no-src');

        let videoCheck = null;
        const video = document.querySelector('video');
        if (video) {
          videoCheck = {
            muted: video.muted,
            playsInline: video.playsInline,
            hasPoster: Boolean(video.getAttribute('poster')),
            paused: video.paused,
          };
        }

        return {
          overflow,
          scrollWidth: document.documentElement.scrollWidth,
          vw,
          outOfBounds: outOfBounds.slice(0, 5),
          headerOverlap,
          fixedOverlaps,
          clippedTexts: clippedTexts.slice(0, 5),
          hardEdges,
          brokenImgs,
          videoCheck,
        };
      });

      if (report.overflow) {
        failures.push(`[${route} @ ${w}px] Horizontal overflow: scrollWidth=${report.scrollWidth} > vw=${report.vw}`);
      }
      if (report.outOfBounds.length > 0) {
        failures.push(`[${route} @ ${w}px] Elements past viewport: ${report.outOfBounds.join(', ')}`);
      }
      if (report.headerOverlap) {
        failures.push(`[${route} @ ${w}px] H1 overlaps fixed header`);
      }
      if (report.fixedOverlaps.length > 0) {
        failures.push(`[${route} @ ${w}px] Fixed/sticky overlap: ${report.fixedOverlaps.join(', ')}`);
      }
      if (report.clippedTexts.length > 0) {
        failures.push(`[${route} @ ${w}px] Clipped text: ${report.clippedTexts.join(', ')}`);
      }
      if (report.hardEdges.length > 0) {
        failures.push(`[${route} @ ${w}px] Hard gradient/glow edge: ${report.hardEdges.join(', ')}`);
      }
      if (report.brokenImgs.length > 0) {
        failures.push(`[${route} @ ${w}px] Broken images: ${report.brokenImgs.join(', ')}`);
      }
      if (consoleErrors.length > 0) {
        failures.push(`[${route} @ ${w}px] Console errors: ${consoleErrors.join(' | ')}`);
      }
      if (failedRequests.length > 0) {
        failures.push(`[${route} @ ${w}px] Failed requests: ${failedRequests.join(' | ')}`);
      }
      if (route === '/' && w === 390 && report.videoCheck) {
        const v = report.videoCheck;
        if (!v.muted || !v.playsInline || !v.hasPoster || v.paused) {
          failures.push(`[/ @ 390px] Hero video check failed: ${JSON.stringify(v)}`);
        }
      }

      page.off('console', onConsole);
      page.off('requestfailed', onReqFailed);
      page.off('response', onResp);
    }

    await context.close();
  }

  // Explicit SPA navigation checks from '/' -> '/projects' (Header link + SearchWidget submit)
  const navCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const navPage = await navCtx.newPage();
  await navPage.goto(BASE + '/', { waitUntil: 'domcontentloaded', timeout: 20000 });
  await navPage.click('header nav a[href="/projects"]');
  await navPage.waitForTimeout(400);
  const h1AfterHeaderClick = await navPage.locator('main h1').textContent();
  if (!navPage.url().includes('/projects') || !h1AfterHeaderClick?.includes('Real Estate')) {
    failures.push(`[SPA Nav] Header Projects click failed: url=${navPage.url()}, h1=${h1AfterHeaderClick}`);
  }
  await navPage.goto(BASE + '/', { waitUntil: 'domcontentloaded', timeout: 20000 });
  await navPage.fill('#search-location', 'Enugu');
  await navPage.click('#search-submit-btn');
  await navPage.waitForTimeout(400);
  const h1AfterSearch = await navPage.locator('main h1').textContent();
  if (!navPage.url().includes('/projects') || !h1AfterSearch?.includes('Real Estate')) {
    failures.push(`[SPA Nav] SearchWidget submit failed: url=${navPage.url()}, h1=${h1AfterSearch}`);
  }
  await navCtx.close();

  await browser.close();

  if (failures.length === 0) {
    console.log('LAYOUT_CHECK_PASSED: 0 failures across all routes and widths.');
  } else {
    console.log(`LAYOUT_CHECK_FAILED (${failures.length} issues):`);
    for (const f of failures) console.log(' - ' + f);
    process.exitCode = 1;
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
