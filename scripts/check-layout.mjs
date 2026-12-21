let chromium;
try {
  ({ chromium } = await import('playwright'));
} catch {
  ({ chromium } = await import('file:///C:/Users/HP/.gemini/antigravity/brain/c33c66bf-f950-49b6-ba08-423815fc5dd6/scratch/node_modules/playwright/index.mjs'));
}

const BASE = process.env.CHECK_URL || 'http://localhost:4173';
const VIEWPORTS = [
  { label: '280px', width: 280, height: 653 },
  { label: '320px', width: 320, height: 700 },
  { label: '360px', width: 360, height: 800 },
  { label: '390px', width: 390, height: 844 },
  { label: '430px', width: 430, height: 932 },
  { label: '600px', width: 600, height: 800 },
  { label: '768px', width: 768, height: 1024 },
  { label: '820px', width: 820, height: 1180 },
  { label: '844x390-landscape', width: 844, height: 390 },
  { label: '1024px', width: 1024, height: 768 },
  { label: '1280px', width: 1280, height: 800 },
  { label: '1440px', width: 1440, height: 900 },
  { label: '1920px', width: 1920, height: 1080 },
  { label: '2560px', width: 2560, height: 1440 },
];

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
  '/admin',
  '/non-existent-page-audit',
];

const DROPDOWN_CHECKS = [
  { route: '/', selector: '#search-type', label: 'SearchWidget Type' },
  { route: '/', selector: '#search-price', label: 'SearchWidget Price' },
  { route: '/projects', selector: '[aria-label="Filter by property type"]', label: 'Projects Type' },
  { route: '/projects', selector: '[aria-label="Filter by location"]', label: 'Projects Location' },
  { route: '/projects', selector: '[aria-label="Filter by price range"]', label: 'Projects Price' },
];
const DROPDOWN_WIDTHS = [320, 390, 768, 1440];

async function run() {
  let browser;
  try {
    browser = await chromium.launch({ headless: true, channel: 'chrome' });
  } catch {
    browser = await chromium.launch({ headless: true, channel: 'msedge' });
  }

  const failures = [];

  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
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
        await page.waitForTimeout(800);
      } catch (e) {
        failures.push(`[${route} @ ${vp.label}] Navigation error: ${e.message}`);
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
          if (el.closest('[aria-hidden="true"]')) continue;
          if (r.right > vw + 2 || r.left < -2) {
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

        const brokenImgs = [];
        const imgsMissingDims = [];
        for (const img of document.querySelectorAll('img')) {
          const s = window.getComputedStyle(img);
          if (s.display === 'none') continue;
          if (img.complete && img.naturalWidth === 0) {
            brokenImgs.push(img.getAttribute('src') || 'no-src');
          }
          if (!img.hasAttribute('width') || !img.hasAttribute('height')) {
            imgsMissingDims.push(img.getAttribute('src') || 'no-src');
          }
        }

        // Check tap targets (< 44px) on buttons, comboboxes, selects, and header/nav links
        const smallTargets = [];
        if (vw < 1024) {
          for (const el of document.querySelectorAll('button, [role="combobox"], select:not([aria-hidden="true"]), header a, nav a')) {
            const s = window.getComputedStyle(el);
            if (s.display === 'none' || s.visibility === 'hidden' || el.getAttribute('aria-hidden') === 'true') continue;
            const r = el.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) continue;
            if (r.height < 43.5 || r.width < 43.5) {
              const label = (el.getAttribute('aria-label') || el.textContent || el.id || el.tagName).trim().slice(0, 28);
              smallTargets.push(`${label} (${Math.round(r.width)}x${Math.round(r.height)})`);
            }
          }
        }

        // Check inputs/selects font-size < 16px below 768px
        const smallInputs = [];
        if (vw < 768) {
          for (const el of document.querySelectorAll('input:not([type="hidden"]):not([type="checkbox"]):not([type="radio"]), textarea, select, [role="combobox"]')) {
            const s = window.getComputedStyle(el);
            if (s.display === 'none' || s.visibility === 'hidden') continue;
            const r = el.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) continue;
            const fs = parseFloat(s.fontSize);
            if (fs < 15.9) {
              const label = (el.id || el.getAttribute('aria-label') || el.tagName).slice(0, 25);
              smallInputs.push(`${label} (${fs}px)`);
            }
          }
        }

        let videoCheck = null;
        const video = document.querySelector('video');
        if (video) {
          const srcs = Array.from(video.querySelectorAll('source')).map((s) => s.getAttribute('src') || '');
          videoCheck = {
            muted: video.muted,
            playsInline: video.playsInline,
            hasPoster: Boolean(video.getAttribute('poster')),
            paused: video.paused,
            srcs,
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
          imgsMissingDims: imgsMissingDims.slice(0, 5),
          smallTargets: smallTargets.slice(0, 5),
          smallInputs: smallInputs.slice(0, 5),
          videoCheck,
        };
      });

      if (report.overflow) {
        failures.push(`[${route} @ ${vp.label}] Horizontal overflow: scrollWidth=${report.scrollWidth} > vw=${report.vw}`);
      }
      if (report.outOfBounds.length > 0) {
        failures.push(`[${route} @ ${vp.label}] Elements past viewport: ${report.outOfBounds.join(', ')}`);
      }
      if (report.headerOverlap) {
        failures.push(`[${route} @ ${vp.label}] H1 overlaps fixed header`);
      }
      if (report.fixedOverlaps.length > 0) {
        failures.push(`[${route} @ ${vp.label}] Fixed/sticky overlap: ${report.fixedOverlaps.join(', ')}`);
      }
      if (report.clippedTexts.length > 0) {
        failures.push(`[${route} @ ${vp.label}] Clipped text: ${report.clippedTexts.join(', ')}`);
      }
      if (report.hardEdges.length > 0) {
        failures.push(`[${route} @ ${vp.label}] Hard gradient/glow edge: ${report.hardEdges.join(', ')}`);
      }
      if (report.brokenImgs.length > 0) {
        failures.push(`[${route} @ ${vp.label}] Broken images: ${report.brokenImgs.join(', ')}`);
      }
      if (report.imgsMissingDims.length > 0) {
        failures.push(`[${route} @ ${vp.label}] Images missing width/height: ${report.imgsMissingDims.join(', ')}`);
      }
      if (report.smallTargets.length > 0) {
        failures.push(`[${route} @ ${vp.label}] Tap targets < 44px: ${report.smallTargets.join(', ')}`);
      }
      if (report.smallInputs.length > 0) {
        failures.push(`[${route} @ ${vp.label}] Input font-size < 16px: ${report.smallInputs.join(', ')}`);
      }
      if (consoleErrors.length > 0) {
        failures.push(`[${route} @ ${vp.label}] Console errors: ${consoleErrors.join(' | ')}`);
      }
      if (failedRequests.length > 0) {
        failures.push(`[${route} @ ${vp.label}] Failed requests: ${failedRequests.join(' | ')}`);
      }
      if (route === '/' && vp.width === 390 && report.videoCheck) {
        const v = report.videoCheck;
        if (!v.muted || !v.playsInline || !v.hasPoster || v.paused || !v.srcs.some((s) => s.includes('mobile'))) {
          failures.push(`[/ @ 390px] Hero video check failed: ${JSON.stringify(v)}`);
        }
      }
      if (route === '/' && vp.width === 1440 && report.videoCheck) {
        const v = report.videoCheck;
        if (!v.muted || !v.playsInline || !v.hasPoster || v.paused || v.srcs.some((s) => s.includes('mobile'))) {
          failures.push(`[/ @ 1440px] Hero video desktop check failed: ${JSON.stringify(v)}`);
        }
      }

      page.off('console', onConsole);
      page.off('requestfailed', onReqFailed);
      page.off('response', onResp);
    }

    await context.close();
  }

  // Dropdown open/bounds/z-index checks at 320, 390, 768, 1440
  for (const w of DROPDOWN_WIDTHS) {
    const ddCtx = await browser.newContext({ viewport: { width: w, height: w <= 390 ? 844 : 900 } });
    const ddPage = await ddCtx.newPage();

    for (const dd of DROPDOWN_CHECKS) {
      await ddPage.goto(BASE + dd.route, { waitUntil: 'domcontentloaded', timeout: 20000 });
      const trigger = ddPage.locator(dd.selector).first();
      try {
        await trigger.waitFor({ state: 'visible', timeout: 10000 });
      } catch {
        failures.push(`[Dropdown ${dd.label} @ ${w}px] Trigger not visible: ${dd.selector}`);
        continue;
      }
      const trigOverflow = await trigger.evaluate((el) => {
        const val = el.querySelector('[data-slot="select-value"]');
        const target = val || el;
        return target.scrollWidth > target.clientWidth + 2;
      });
      if (trigOverflow) {
        failures.push(`[Dropdown ${dd.label} @ ${w}px] Trigger text overflows`);
      }

      await trigger.evaluate((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < 96 || r.bottom > window.innerHeight - 24) {
          el.scrollIntoView({ behavior: 'instant', block: 'center', inline: 'nearest' });
        }
      });
      await ddPage.waitForTimeout(150);
      await trigger.click();
      await ddPage.waitForTimeout(250);
      const listbox = ddPage.locator('[role="listbox"]').first();
      if ((await listbox.count()) === 0) {
        failures.push(`[Dropdown ${dd.label} @ ${w}px] Panel [role="listbox"] did not open`);
        continue;
      }

      const panelReport = await ddPage.evaluate(() => {
        const panel = document.querySelector('[role="listbox"]');
        const wrapper = panel?.closest('[data-radix-popper-content-wrapper]') || panel;
        const header = document.querySelector('header');
        if (!panel || !wrapper) return { missing: true };
        const pr = panel.getBoundingClientRect();
        const hr = header ? header.getBoundingClientRect() : null;
        const wrapperZ = parseInt(window.getComputedStyle(wrapper).zIndex || '0', 10) || 0;
        const headerZ = header ? (parseInt(window.getComputedStyle(header).zIndex || '0', 10) || 0) : 0;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        return {
          missing: false,
          outX: pr.left < -2 || pr.right > vw + 2,
          outY: pr.top < -2 || pr.bottom > vh + 2,
          behindHeader: hr ? (pr.top < hr.bottom && wrapperZ <= headerZ) : false,
          pr: { left: Math.round(pr.left), right: Math.round(pr.right), top: Math.round(pr.top), bottom: Math.round(pr.bottom) },
          vw,
          vh,
        };
      });

      if (panelReport.missing) {
        failures.push(`[Dropdown ${dd.label} @ ${w}px] Missing panel`);
      } else {
        if (panelReport.outX || panelReport.outY) {
          failures.push(`[Dropdown ${dd.label} @ ${w}px] Panel out of viewport: ${JSON.stringify(panelReport.pr)} in ${panelReport.vw}x${panelReport.vh}`);
        }
        if (panelReport.behindHeader) {
          failures.push(`[Dropdown ${dd.label} @ ${w}px] Panel behind header`);
        }
      }

      await ddPage.keyboard.press('Escape');
      await ddPage.waitForTimeout(250);
    }

    await ddCtx.close();
  }

  // Explicit SPA navigation checks from '/' -> '/projects' (Header link + SearchWidget submit)
  const navCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const navPage = await navCtx.newPage();
  await navPage.goto(BASE + '/', { waitUntil: 'domcontentloaded', timeout: 20000 });
  await navPage.click('header nav a[href="/projects"]');
  try {
    await navPage.locator('main h1').filter({ hasText: 'Real Estate' }).waitFor({ timeout: 5000 });
  } catch {
    // checked below
  }
  const h1AfterHeaderClick = await navPage.locator('main h1').textContent();
  if (!navPage.url().includes('/projects') || !h1AfterHeaderClick?.includes('Real Estate')) {
    failures.push(`[SPA Nav] Header Projects click failed: url=${navPage.url()}, h1=${h1AfterHeaderClick}`);
  }
  await navPage.goto(BASE + '/', { waitUntil: 'domcontentloaded', timeout: 20000 });
  await navPage.fill('#search-location', 'Enugu');
  await navPage.click('#search-submit-btn');
  try {
    await navPage.locator('main h1').filter({ hasText: 'Real Estate' }).waitFor({ timeout: 5000 });
  } catch {
    // checked below
  }
  const h1AfterSearch = await navPage.locator('main h1').textContent();
  if (!navPage.url().includes('/projects') || !h1AfterSearch?.includes('Real Estate')) {
    failures.push(`[SPA Nav] SearchWidget submit failed: url=${navPage.url()}, h1=${h1AfterSearch}`);
  }
  await navCtx.close();

  await browser.close();

  if (failures.length === 0) {
    console.log('LAYOUT_CHECK_PASSED: 0 failures across all routes, viewports, and dropdowns.');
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
