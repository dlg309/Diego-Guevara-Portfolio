import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { internalNotes } from '../internal-notes.mjs';

const site = JSON.parse(readFileSync('src/content/site.json', 'utf8'));
const projectPages = JSON.parse(readFileSync('src/content/project-pages.json', 'utf8'));
const headings = ['Overview', 'Problem', 'Solution', 'Architecture', 'Development', 'Results', 'Evidence'];
const workOrder = ['echo-mountain', 'zipheatmap', 'registration-reconciliation', 'pledge-reminders', 'customer-studio', 'echo-mountain-v1', 'alpfa-points', 'tempo-ai', 'rps', 'personal-portfolio'];
const workLabels = ['Echo Mountain V3', 'ZipHeatMap', 'Registration Reconciliation', 'Pledge Reminder Automation', 'Group Customer Studio', 'Echo Mountain V1', 'ALPFA NJIT Chapter App', 'Tempo AI', 'Rock, Paper, Scissors', 'Personal Portfolio'];
const workSections = ['At a Glance', 'Problem & Context', 'My Contribution', 'Solution & Architecture', 'Development', 'Results & Evidence', 'Limitations & Lessons'];
const noOverflow = page => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);

test('Work reference workspace switches project data and keeps direct routes', async ({ page }) => {
  await page.goto('./work/');
  await expect(page.getByRole('heading',{level:1})).toHaveText('Projects with Purpose');
  await expect(page.locator('.workspace-tabs button')).toHaveCount(projectPages.length);
  expect(new Set(workOrder)).toEqual(new Set(projectPages.map(item => item.slug)));
  await expect(page.locator('.workspace-tabs button strong')).toHaveText(workLabels);
  await expect(page.locator('.workspace-tab-icon')).toHaveText(['◇', '◎', '⇄', '⌘', '▦', '◇', '☆', '≋', '✂︎', '❖']);
  await expect(page.locator('.nav-link')).toHaveText(['Home','Work','Experience','Background','Contact']);
  await expect(page.locator('.brand small')).toHaveText('BUSINESS + TECHNOLOGY');
  await expect(page.locator('.workspace-project-heading h2')).toHaveText('Echo Mountain V3');
  await page.locator('.workspace-tabs button').filter({hasText:'Tempo AI'}).click();
  await expect(page.locator('.workspace-project-heading h2')).toHaveText('Tempo AI');
  await expect(page).toHaveURL(/project=tempo-ai/);
  await page.reload();
  await expect(page.locator('.workspace-project-heading h2')).toHaveText('Tempo AI');
  await page.getByRole('navigation',{name:'On this page'}).getByRole('link',{name:'Results & Evidence',exact:true}).click();
  await expect(page).toHaveURL(/#results$/);
  await expect.poll(() => page.getByRole('navigation',{name:'On this page'}).locator('a[aria-current="location"]').textContent()).toContain('Results & Evidence');
  await page.locator('.workspace-project-heading').getByRole('link').click();
  await expect(page).toHaveURL(/\/work\/tempo-ai\/$/);
  await page.goto('./work/#alpfa');
  await expect(page).toHaveURL(/\/work\/alpfa-points\/$/);
});

test('Work switcher features Echo Mountain V3, honours deep links and keeps history working', async ({ page }) => {
  const tabs = page.locator('.workspace-tabs button');
  const badges = page.locator('.workspace-active');
  await page.goto('./work/');
  await expect(tabs.nth(0)).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.workspace-tabs button[aria-pressed="true"]')).toHaveCount(1);
  await expect(badges).toHaveText(['ACTIVE • FEATURED']);
  await expect(tabs.nth(0).locator('.workspace-active')).toHaveCount(1);
  for (const [query, title] of [['zipheatmap', 'ZipHeatMap'], ['echo-mountain-v1', 'Echo Mountain V1']]) {
    await page.goto(`./work/?project=${query}`);
    await expect(page.locator('.workspace-project-heading h2')).toHaveText(title);
    await expect(tabs.nth(workOrder.indexOf(query))).toHaveAttribute('aria-pressed', 'true');
    await expect(badges).toHaveText(['ACTIVE']);
  }
  await page.goto('./work/?project=not-a-project');
  await expect(page.locator('.workspace-project-heading h2')).toHaveText('Echo Mountain V3');
  await expect(badges).toHaveText(['ACTIVE • FEATURED']);
  await tabs.filter({ hasText: 'Echo Mountain V1' }).click();
  await expect(page).toHaveURL(/project=echo-mountain-v1/);
  await expect(badges).toHaveText(['ACTIVE']);
  await tabs.filter({ hasText: 'ZipHeatMap' }).click();
  await page.goBack();
  await expect(page.locator('.workspace-project-heading h2')).toHaveText('Echo Mountain V1');
  await expect(badges).toHaveText(['ACTIVE']);
  await page.goForward();
  await expect(page.locator('.workspace-project-heading h2')).toHaveText('ZipHeatMap');
  await tabs.nth(0).click();
  await expect(badges).toHaveText(['ACTIVE • FEATURED']);
});

test('page headers render one hologram per page and respond to pointer and keyboard', async ({ page }) => {
  for (const [path, variant, title] of [['./work/', 'crystal', 'Crystal Core'], ['./experience/', 'signal', 'Signal Sphere'], ['./background/', 'orbital', 'Orbital Clock']]) {
    await page.goto(path);
    const holo = page.locator('.page-hero canvas');
    await expect(holo).toHaveCount(1);
    await expect(holo).toHaveAttribute('data-holo', variant);
    await expect(holo).toHaveAttribute('aria-label', `Pause ${title}. Drag or use arrow keys to rotate.`);
    await holo.focus();
    await page.keyboard.press('Enter');
    await expect(holo).toHaveAttribute('aria-pressed', 'true');
    await expect(holo).toHaveAttribute('aria-label', `Resume ${title}. Drag or use arrow keys to rotate.`);
    await page.keyboard.press(' ');
    await expect(holo).toHaveAttribute('aria-pressed', 'false');
    expect(await noOverflow(page)).toBe(true);
  }
});

test('page headers start still under reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./experience/');
  await expect(page.locator('.page-hero canvas')).toHaveAttribute('aria-pressed', 'true');
});

test('contact hero stacks the supporting sentence under a full-width heading', async ({ page }) => {
  await page.goto('./contact/');
  const heading = await page.locator('.contact-hero h1').boundingBox();
  const copy = await page.locator('.contact-hero__body p').boundingBox();
  expect(copy.y).toBeGreaterThan(heading.y + heading.height - 1);
  expect(Math.abs(copy.x - heading.x)).toBeLessThan(1);
});

test('all project routes refresh into the same seven-part case study structure', async ({ page, request }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  for (const entry of projectPages) {
    const response = await page.goto('./work/' + entry.slug + '/');
    expect(response.ok(), entry.slug).toBe(true);
    await page.reload();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(entry.label);
    const quick = page.locator('.project-page__heading .project-proof');
    await expect(quick.locator('dt')).toHaveText(['I did', 'Result', 'Proof']);
    await expect(page.locator('.case-study-section > h2')).toHaveText(headings);
    await expect(page.locator('.case-section-nav a')).toHaveText(headings);
    // Fields without a public answer are left out; the rest keep their order.
    const decisions = await page.locator('.case-decision dt').allTextContents();
    expect(decisions, entry.slug).toEqual(['Problem encountered', 'Investigation and research', 'Alternatives considered', 'Implementation decision', 'Verification and results', 'Lessons learned'].filter(label => decisions.includes(label)));
    expect(decisions, entry.slug).toEqual(expect.arrayContaining(['Problem encountered', 'Implementation decision']));
    for (const detail of await page.locator('.case-study-section dd, .case-study-section p').allTextContents()) expect(detail.trim(), entry.slug).not.toBe('');
    await expect(page.locator('.nav-link[aria-current="page"]')).toHaveText('Work');
    await expect(page.getByRole('heading', { name: 'AI collaboration', exact: true })).toHaveCount(0);
    expect(await noOverflow(page), entry.slug).toBe(true);
    for (const image of await page.locator('.case-media-grid img').all()) {
      expect(await image.getAttribute('alt')).toBeTruthy();
      expect(await image.getAttribute('loading')).toBe('lazy');
      const source = await image.getAttribute('src');
      expect((await request.get(new URL(source, page.url()).href)).ok(), source).toBe(true);
    }
  }
  expect(errors).toEqual([]);
});

test('project and process navigation remain separate and reachable while scrolling', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const viewport of [{ width: 1440, height: 900 }, { width: 1200, height: 520 }]) {
    await page.setViewportSize(viewport);
    await page.goto('./work/customer-studio/');
    await page.evaluate(() => window.scrollTo({ top: 1100, behavior: 'instant' }));
    const rail = page.locator('.project-page__rail');
    await expect(rail).toHaveCSS('position', 'sticky');
    await expect(page.getByRole('navigation', { name: 'Core projects' }).getByRole('link')).toHaveCount(7);
    await expect.poll(() => rail.evaluate(node => {
      const rect = node.getBoundingClientRect();
      return rect.top >= 0 && rect.bottom <= innerHeight - 15;
    })).toBe(true);
    for (const section of ['Development', 'Evidence']) {
      const link = page.getByRole('navigation', { name: 'On this page' }).getByRole('link', { name: section, exact: true });
      await link.focus();
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(new RegExp('#' + section.toLowerCase() + '$'));
      await expect.poll(() => page.locator('#' + section.toLowerCase()).evaluate(node => node.getBoundingClientRect().top)).toBeGreaterThanOrEqual(0);
    }
    await page.getByRole('navigation', { name: 'Core projects' }).getByRole('link', { name: 'Tempo AI' }).click();
    await expect(page).toHaveURL(/\/work\/tempo-ai\/$/);
    await page.getByRole('button', { name: /Earlier work & coursework/ }).click();
    await page.getByRole('navigation', { name: 'Earlier work and coursework' }).getByRole('link', { name: 'Echo Mountain V1' }).click();
    await expect(page).toHaveURL(/\/work\/echo-mountain-v1\/$/);
    expect(await noOverflow(page)).toBe(true);
  }
  for (const width of [390, 768]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('./work/echo-mountain/');
    await expect(page.locator('.project-page__rail')).toHaveCSS('position', 'static');
    await expect(page.locator('#project-picker')).toBeVisible();
    await page.locator('#project-picker').selectOption('pledge-reminders');
    await expect(page).toHaveURL(/\/work\/pledge-reminders\/$/);
    await expect(page.locator('.case-section-nav a')).toHaveCount(7);
    expect(await noOverflow(page)).toBe(true);
  }
});

test('case deep links and V1/V3 distinctions stay honest', async ({ page }) => {
  await page.goto('./work/echo-mountain/#architecture');
  await page.reload();
  await expect(page.locator('#architecture h2')).toHaveText('Architecture');
  await expect(page.getByRole('heading', { name: 'V2 development captures' })).toHaveCount(0);
  await expect(page.locator('#development')).toContainText('V2 was an earlier stage of V3');
  await expect(page.getByRole('heading', { name: 'Gameplay recording' })).toBeVisible();
  await expect(page.locator('#evidence a[href="https://github.com/dlg309/EchoMountainGame/tree/v3/asset-and-riding-refresh"]')).toHaveCount(1);
  await expect(page.locator('#evidence a[href="https://dlg309.github.io/ai-game-dev-research/"]')).toHaveCount(1);
  await expect(page.locator('.project-page__heading')).toContainText('Sunset Basin');
  await expect(page.locator('.project-page__heading')).not.toContainText('two routes');
  await page.goto('./work/echo-mountain-v1/');
  await expect(page.locator('#evidence a[href="https://dlg309.github.io/Echo-Mountain/"]')).toHaveCount(1);
  await expect(page.locator('#results')).toContainText('57 tests');
  await expect(page.locator('#results')).toContainText('November 12, 2026');
  await page.goto('./work/zipheatmap/');
  await expect(page.locator('.case-media-grid img')).toHaveCount(8);
  await expect(page.locator('#results')).toContainText('no measured time-savings');
});

test('V3 gameplay plays inline in the card and case study, with image fallback elsewhere', async ({ page, request }) => {
  await page.goto('./');
  const videoCard = page.locator('.flagship');
  const cardVideo = videoCard.locator('video');
  await expect(cardVideo).toHaveAttribute('controls', '');
  await expect(cardVideo).toHaveAttribute('playsinline', '');
  await expect(cardVideo).toHaveAttribute('aria-label', 'Echo Mountain V3 gameplay demo');
  await expect(cardVideo).toHaveAttribute('src', /echo-v3-demo\.mp4$/);
  await expect(cardVideo).toHaveAttribute('poster', /echo-v3-high-traverse\.jpg$/);
  await expect(cardVideo.locator('track')).toHaveCount(0);
  expect((await request.get(new URL(await cardVideo.getAttribute('src'), page.url()).href)).ok()).toBe(true);
  const imageCard = page.locator('.featured-card').filter({ hasText: 'Tempo' });
  await expect(imageCard.locator('video')).toHaveCount(0);
  await expect(imageCard.locator('.featured-card__image img')).toBeVisible();

  await page.goto('./work/echo-mountain/');
  const caseVideo = page.locator('#evidence .case-media-groups video');
  await expect(caseVideo).toHaveAttribute('controls', '');
  await expect(caseVideo).toHaveAttribute('playsinline', '');
  await expect(caseVideo).toHaveAttribute('poster', /echo-v3-high-traverse\.jpg$/);
  await expect(caseVideo.locator('track')).toHaveCount(0);
  await expect(page.locator('#evidence .case-media-grid img')).not.toHaveCount(0);
  await page.goto('./work/zipheatmap/');
  await expect(page.locator('#evidence video')).toHaveCount(0);
  await expect(page.locator('#evidence .case-media-grid img')).not.toHaveCount(0);
});

test('Work selector shows the V3 video beside its summary and an image fallback for other projects', async ({ page }) => {
  await page.goto('./work/?project=echo-mountain');
  await expect(page.locator('.workspace-project-heading h2')).toHaveText('Echo Mountain V3');
  const preview = page.locator('.workspace-project-preview');
  await expect(preview.locator('video')).toHaveAttribute('controls', '');
  await expect(preview.locator('video')).toHaveAttribute('playsinline', '');
  await expect(preview.locator('video')).toHaveAttribute('poster', /echo-v3-high-traverse\.jpg$/);
  await expect(preview.locator('video')).toHaveAttribute('src', /echo-v3-demo\.mp4$/);
  await expect(preview.locator('video track')).toHaveCount(0);
  await expect(preview.locator('img')).toHaveCount(0);
  await page.locator('.workspace-tabs button').filter({ hasText: 'ZipHeatMap' }).click();
  await expect(preview.locator('video')).toHaveCount(0);
  await expect(preview.locator('img')).toBeVisible();
});

test('home, hub and case studies retain links, assets, headings and accessibility', async ({ page, request }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await expect(page.locator('#hero-title .hero-tagline')).toHaveText(site.headline);
  await expect(page.locator('.hero-eyebrow')).toHaveText(site.eyebrow);
  await expect(page.locator('.capability h2')).toHaveText(site.capabilities.map(item => item.title));
  await expect(page.locator('#flagship-title')).toHaveText('Echo Mountain V3');
  await expect(page.locator('.featured-card')).toHaveCount(3);
  const islands = page.locator('.landscape-piece');
  await expect(islands).toHaveCount(7);
  expect((await new AxeBuilder({ page }).include('.project-landscape').analyze()).violations).toEqual([]);
  await expect(page.locator('.landscape-wires path')).toHaveCount(2);
  await expect(page.locator('.landscape-status')).toHaveText(['Featured']);
  expect(await islands.evaluateAll(links => links.map(link => link.getAttribute('href')))).toEqual(['echo-mountain', 'pledge-reminders', 'zipheatmap', 'registration-reconciliation', 'tempo-ai', 'customer-studio', 'alpfa-points'].map(slug => `./work/${slug}/`));
  for (const island of await islands.all()) await expect(island).toBeVisible();
  await page.locator('.landscape-piece[href="./work/tempo-ai/"]').click();
  await expect(page).toHaveURL(/\/work\/tempo-ai\/$/);
  for (const route of ['', 'work/', 'work/echo-mountain/', 'work/customer-studio/', 'background/', 'experience/', 'contact/']) {
    await page.goto('./' + route);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.locator('.nav-link[aria-current="page"]')).toHaveCount(1);
    expect((await new AxeBuilder({ page }).analyze()).violations, route).toEqual([]);
    expect(await noOverflow(page), route).toBe(true);
  }
  for (const path of [site.resume, site.resumeDetailed]) {
    const response = await request.get(path.replace('./assets/', './'));
    expect(response.ok()).toBe(true);
    expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
  }
  expect((await request.get('./visuals/portfolio-social.png')).ok()).toBe(true);
});

test('silver controls and editorial contact stay consistent at mobile, tablet, and desktop sizes', async ({ page }) => {
  for (const viewport of [{ width: 390, height: 844 }, { width: 768, height: 900 }, { width: 1440, height: 900 }]) {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const route of ['', 'work/', 'experience/', 'background/', 'contact/']) {
      await page.goto(`./${route}`);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), `${route || 'home'} at ${viewport.width}`).toBe(true);
      const tokens = await page.evaluate(() => {
        const css = getComputedStyle(document.documentElement);
        return ['--bg', '--surface', '--surface-raised', '--accent', '--pill-pad-inline'].map(name => css.getPropertyValue(name).trim());
      });
      expect(tokens).toEqual(['#17181b', '#222831', '#2b323d', '#93c5fd', '1.05rem']);
      if (route === 'work/') {
        await expect(page.locator('#work .section-header__widget')).toHaveCount(0);
      }
      if (route === 'contact/') {
        await expect(page.locator('#contact .contact-hero h1')).toHaveText('Let’s make something useful.');
        await expect(page.getByRole('link', { name: 'Email Diego' })).toHaveCSS('background-color', 'rgb(147, 197, 253)');
      }
    }
  }
});

test('page headers share one style and the role rail and background focus work', async ({ page }) => {
  for (const [path, icon] of [['./work/', 'work'], ['./experience/', 'experience'], ['./background/', 'background']]) {
    await page.goto(path);
    await expect(page.locator('.page-hero h1'), icon).toHaveCount(1);
    await expect(page.locator('.page-hero__icon svg'), icon).toBeVisible();
  }
  const accents = {};
  for (const path of ['./work/', './experience/', './background/', './contact/']) {
    await page.goto(path);
    accents[path] = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--page-accent').trim());
  }
  expect(new Set(Object.values(accents))).toEqual(new Set(['#93c5fd']));
  await page.goto('./experience/');
  const experience = page.locator('#experience');
  await expect(experience.locator('.section-header__choice')).toHaveCount(0);
  await experience.locator('.role-choice').nth(1).click();
  await expect(experience.locator('#role-detail h2')).toHaveText('Waiter');
  await expect(experience.locator('.role-choice').nth(1)).toHaveAttribute('aria-pressed', 'true');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  await page.goto('./background/');
  const background = page.locator('#about');
  const focus = background.locator('.section-header__choice');
  await focus.nth(1).click();
  await expect(focus.nth(1)).toHaveAttribute('aria-pressed', 'true');
  await expect(background.locator('#approach')).toHaveClass(/background-card--selected/);
  await focus.nth(2).click();
  await expect(background.locator('#hobbies')).toHaveClass(/background-card--selected/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('scroll reveals, keyboard focus, live reduced motion, and theme contrast', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('./');
  const lastCard = page.locator('.home-next');
  await expect(lastCard).toHaveClass(/reveal-pending/);
  await lastCard.getByRole('link').first().focus();
  await expect(lastCard).not.toHaveClass(/reveal-pending/);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.reveal-pending')).toHaveCount(0);
  const ratios = await page.evaluate(() => {
    const css = getComputedStyle(document.documentElement);
    const luminance = token => {
      const hex = css.getPropertyValue(token).trim().slice(1);
      const rgb = [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4);
      return rgb[0] * .2126 + rgb[1] * .7152 + rgb[2] * .0722;
    };
    const contrast = (a, b) => (Math.max(luminance(a), luminance(b)) + .05) / (Math.min(luminance(a), luminance(b)) + .05);
    return ['--bg', '--surface', '--surface-raised'].flatMap(bg => ['--text', '--muted', '--meta', '--accent', '--accent-strong'].map(fg => contrast(fg, bg))).concat(contrast('--ink', '--accent'), contrast('--ink', '--accent-strong'));
  });
  expect(Math.min(...ratios)).toBeGreaterThanOrEqual(4.5);
  await lastCard.getByRole('link').first().focus();
  const focus = await lastCard.getByRole('link').first().evaluate(node => { const s = getComputedStyle(node); return { style: s.outlineStyle, width: s.outlineWidth }; });
  expect(focus).toEqual({ style: 'solid', width: '2px' });
});

test('contact cards and copy control work by keyboard and report clipboard failure', async ({ page, context }) => {
  for (const viewport of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
    await page.setViewportSize(viewport);
    await page.goto('./contact/');
    await expect(page.locator('.contact-hero, .contact-action-card')).toHaveCount(2);
    await expect(page.locator('.contact-action-card__profiles li')).toHaveCount(3);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  const resumeLink = page.getByRole('link', { name: 'Download résumé' });
  const resumeResponse = await page.request.get(new URL(await resumeLink.getAttribute('href'), page.url()).href);
  expect(resumeResponse.ok()).toBe(true);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const copy = page.locator('.contact-action-card__copy');
  await copy.focus();
  await page.keyboard.press('Enter');
  await expect(copy).toContainText('Copied ✓');
  await expect(page.locator('.contact-action-card__status')).toHaveText('Email address copied.');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(site.email);
  await expect(copy).toContainText('Copy', { timeout: 4000 });
  await expect(page.getByRole('link', { name: 'Email Diego' })).toHaveAttribute('href', `mailto:${site.email}`);
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: { writeText: async () => { throw new Error('Clipboard unavailable in test'); } },
  }));
  await copy.focus();
  await page.keyboard.press('Space');
  await expect(page.locator('.contact-action-card__status')).toContainText(`Email me at ${site.email}`);
});

test('keyboard navigation, compact header, and mobile focus return', async ({ page }, testInfo) => {
  await page.goto('./work/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.locator('.brand').focus();
  await page.evaluate(() => window.scrollTo({ top: 500, behavior: 'instant' }));
  await expect(page.locator('.site-header')).toHaveClass(/site-header--scrolled/);
  if (testInfo.project.name === 'desktop') {
    // Wide screens keep the main navigation after scrolling, without a menu button.
    await expect(page.getByRole('link', { name: 'Experience', exact: true })).toBeVisible();
    await expect(page.locator('.menu-toggle')).toBeHidden();
    const nav = await page.locator('.nav').boundingBox();
    const resume = await page.locator('.header-resume').boundingBox();
    expect(nav.x + nav.width + 8).toBeLessThanOrEqual(resume.x);
    // Mid widths still collapse into the menu button.
    await page.setViewportSize({ width: 900, height: 900 });
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.evaluate(() => window.scrollTo({ top: 500, behavior: 'instant' }));
    await expect(page.locator('.site-header')).toHaveClass(/site-header--scrolled/);
  }
  await page.locator('.menu-toggle').evaluate(async menu => {
    await Promise.all(menu.getAnimations().map(animation => animation.finished.catch(() => undefined)));
  });
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Open navigation menu' })).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
});

test('header transition stays stable around the scroll threshold', async ({ page }) => {
  await page.setViewportSize({ width: 900, height: 900 });
  await page.goto('./work/');
  const header = page.locator('.site-header');
  for (const [position, compact] of [[119, false], [121, true], [119, false], [121, true]]) {
    await page.evaluate(y => window.scrollTo({ top: y, behavior: 'instant' }), position);
    await expect(header).toHaveClass(compact ? /site-header--scrolled/ : /^site-header$/);
    await page.waitForTimeout(300);
    expect(await page.evaluate(() => Math.round(window.scrollY))).toBe(position);
    await expect(header).toHaveClass(compact ? /site-header--scrolled/ : /^site-header$/);
  }
  await expect(page.getByRole('button', { name: 'Open navigation menu' })).toBeVisible();
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('dialog').getByRole('link', { name: 'Background' }).click();
  await expect(page).toHaveURL(/\/background\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('The person behind the projects.');
});

test('experience timeline and background stay usable at mobile and desktop sizes', async ({ page }) => {
  for (const viewport of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('./experience/');
    await expect(page.locator('.nav-link')).toHaveText(['Home', 'Work', 'Experience', 'Background', 'Contact']);
    const roles = page.locator('.role-choice');
    await expect(roles).toHaveCount(site.experience.length);
    await expect(roles.first()).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.role-metrics')).toContainText('330');
    await roles.nth(1).focus();
    await page.keyboard.press('Enter');
    await expect(roles.nth(1)).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.role-detail h2')).toHaveText('Waiter');
    await expect(page.locator('.role-metrics')).toHaveCount(0);
    await roles.nth(2).focus();
    await page.keyboard.press('Space');
    await expect(page.locator('.role-detail h2')).toHaveText('Poll Worker / Election Administrator');
    await expect(page.locator('.skills-area .skill-group')).toHaveCount(site.skillGroups.length);
    expect(await page.locator('.experience-layout, .skills-area, .experience-extras').evaluateAll(nodes => nodes.map(node => node.className))).toEqual(['experience-layout', 'skills-area', 'experience-extras']);
    await expect(page.locator('.experience-extras .credentials')).toHaveCount(2);
    await expect(page.getByRole('heading', { name: 'Credentials', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Involvement', exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

    await page.goto('./background/');
    await expect(page.getByRole('heading', { name: 'Engineering Approach' })).toBeVisible();
    await expect(page.locator('.approach-content .principles h3')).toHaveText(['Business discovery', 'Research', 'Specification', 'Implementation', 'Verification', 'Delivery']);
    await expect(page.locator('.hobby-list li')).toHaveCount(site.hobbies.length);
    await expect(page.locator('.skill-group')).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

  }
});

test('Work jump links keep headings below the sticky index across breakpoints', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  for (const width of [1440,768,390]) {
    await page.setViewportSize({width,height:900});
    await page.goto('./work/?project=tempo-ai');
    const link = page.getByRole('navigation',{name:'On this page'}).getByRole('link',{name:'Results & Evidence',exact:true});
    await link.click();
    await expect(link).toHaveAttribute('aria-current','location');
    const clearance = await page.evaluate(() => {
      const heading = document.querySelector('#results h3').getBoundingClientRect();
      const header = document.querySelector('.site-header').getBoundingClientRect();
      const toc = document.querySelector('.workspace-toc').getBoundingClientRect();
      return heading.top - (innerWidth <= 1000 ? toc.bottom : header.bottom);
    });
    expect(clearance, 'heading clearance at ' + width).toBeGreaterThanOrEqual(0);
    expect(await noOverflow(page)).toBe(true);
  }
});

test('Work selector includes secondary projects and bottom scrollspy reaches final section', async ({page}) => {
  await page.goto('./work/');
  await page.locator('.workspace-tabs button').filter({hasText:'ZipHeatMap'}).click();
  await expect(page.locator('.workspace-project-heading h2')).toHaveText('ZipHeatMap');
  await expect(page).toHaveURL(/project=zipheatmap/);
  await page.reload();
  await expect(page.locator('.workspace-project-heading h2')).toHaveText('ZipHeatMap');
  for (const width of [1440,768,390]) {
    await page.setViewportSize({width,height:900});
    await page.evaluate(() => window.scrollTo({top: document.documentElement.scrollHeight,behavior:'instant'}));
    await expect(page.getByRole('navigation',{name:'On this page'}).getByRole('link',{name:'Limitations & Lessons'})).toHaveAttribute('aria-current','location');
    expect(await noOverflow(page)).toBe(true);
  }
});

test('public pages show no internal notes', async ({ page }) => {
  for (const path of ['./', './work/', './experience/', './background/', './contact/', ...projectPages.flatMap(item => [`./work/${item.slug}/`, `./work/?project=${item.slug}`])]) {
    await page.goto(path);
    await expect(page.locator('main')).toBeVisible();
    expect(await page.evaluate(() => document.body.textContent), path).not.toMatch(internalNotes);
  }
});

test('section deep links scroll to their section below the sticky header', async ({ page }) => {
  await page.goto('./work/echo-mountain/#results');
  await expect.poll(() => page.evaluate(() => Math.round(window.scrollY))).toBeGreaterThan(500);
  const { top, header } = await page.evaluate(() => ({ top: document.getElementById('results').getBoundingClientRect().top, header: document.querySelector('.site-header').getBoundingClientRect().bottom }));
  expect(top).toBeGreaterThanOrEqual(header);
  expect(top).toBeLessThan(220);
});

test('Back restores the scroll position of the page you left', async ({ page }) => {
  await page.goto('./');
  await page.evaluate(() => window.scrollTo({ top: 1200, behavior: 'instant' }));
  await page.goto('./experience/');
  await page.goBack();
  // The browser's own restore arrives late on this site, so check quickly.
  await expect.poll(() => page.evaluate(() => Math.round(window.scrollY)), { timeout: 1000 }).toBeGreaterThan(1150);
});

test('Back to top returns to the top and leaves no hash behind', async ({ page }) => {
  await page.goto('./contact/');
  await page.evaluate(() => window.scrollTo({ top: 400, behavior: 'instant' }));
  await page.locator('footer a', { hasText: 'Back to top' }).click();
  await expect.poll(() => page.evaluate(() => Math.round(window.scrollY))).toBe(0);
  expect(new URL(page.url()).hash).toBe('');
});

test('small links meet the 24px target size and role changes announce once', async ({ page }) => {
  await page.goto('./work/?project=tempo-ai');
  for (const selector of ['.workspace-evidence a', '.workspace-project-links a', '.brand']) {
    const box = await page.locator(selector).first().boundingBox();
    expect(box.height, selector).toBeGreaterThanOrEqual(24);
  }
  await page.goto('./');
  expect((await page.locator('.featured-all').boundingBox()).height).toBeGreaterThanOrEqual(44);
  for (const path of ['./experience/', './background/']) {
    await page.goto(path);
    await expect(page.locator('main [aria-live]'), path).toHaveCount(path === './experience/' ? 0 : 1);
  }
});

test('the menu button stays fully on screen after scrolling', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'phone layout only');
  await page.goto('./work/pledge-reminders/');
  await page.evaluate(() => window.scrollTo({ top: 1500, behavior: 'instant' }));
  await expect(page.locator('.site-header')).toHaveClass(/site-header--scrolled/);
  const box = await page.locator('.menu-toggle').boundingBox();
  expect(box.y).toBeGreaterThanOrEqual(0);
  expect(box.y + box.height).toBeLessThanOrEqual(await page.locator('.site-header').evaluate(header => header.getBoundingClientRect().bottom));
});

test('every project shows the same seven sections with one documented flow card', async ({ page }) => {
  const slugs = projectPages.map(entry => entry.slug);
  for (const slug of slugs) {
    await page.goto(`./work/?project=${slug}`);
    await expect(page.locator('.workspace-section > h3'), slug).toHaveText(workSections.map((label, index) => `${index + 1}. ${label}`));
    await expect(page.locator('.workspace-toc a'), slug).toHaveText(workSections);
    await expect(page.locator('#solution .workspace-diagram'), slug).toHaveCount(1);
    const evidence = await page.locator('.workspace-evidence a').evaluateAll(links => links.map(link => link.href));
    expect(new Set(evidence).size, slug).toBe(evidence.length);
    for (const detail of await page.locator('.workspace-section dd, .workspace-section > p').allTextContents()) expect(detail.trim(), slug).not.toBe('');
    await expect(page.locator('.workspace-diagram'), slug).toHaveCount(1);
  }
  await page.goto('./work/?project=customer-studio');
  const steps = page.locator('#solution .workspace-diagram button');
  await steps.nth(1).click();
  await expect(steps.nth(1)).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#solution .workspace-diagram p[aria-live]')).toHaveText(await steps.nth(1).innerText().then(text => text.replace(/^\d+\s*/, '')));
});

test('gallery screenshots load the small copy on standard screens', async ({ page }) => {
  await page.goto('./work/alpfa-points/');
  const shots = page.locator('.case-media-grid img[srcset][data-shape="phone"]');
  expect(await shots.count()).toBeGreaterThan(0);
  for (const shot of await shots.all()) {
    await shot.scrollIntoViewIfNeeded();
    await expect.poll(() => shot.evaluate(img => img.currentSrc)).toContain('/thumbs/');
  }
});

test('Group Customer Studio links its live demo from the project description', async ({ page }) => {
  const demo = 'https://dlg309.github.io/Group-Customer-Studio/';
  await page.goto('./work/?project=customer-studio');
  await expect(page.locator('.workspace-project-heading').getByRole('link', { name: /Try the live demo/ })).toHaveAttribute('href', demo);
  await page.goto('./work/customer-studio/');
  await expect(page.locator('.project-page__heading').getByRole('link', { name: /Try the live demo/ })).toHaveAttribute('href', demo);
  await page.locator('#evidence .case-media-grid img').last().scrollIntoViewIfNeeded();
  const images = page.locator('#evidence .case-media-grid img');
  await expect(images).toHaveCount(4);
  for (const image of await images.all()) await expect.poll(() => image.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
});

test('the first painted frame already shows the page and motion respects reduced motion', async ({ page }) => {
  await page.addInitScript(() => requestAnimationFrame(() => { window.firstFrameHasMain = !!document.getElementById('main'); }));
  await page.goto('./work/');
  expect(await page.evaluate(() => window.firstFrameHasMain)).toBe(true);
  expect(await page.locator('script[type="module"]').evaluateAll(scripts => scripts.every(script => script.getAttribute('blocking') === 'render'))).toBe(true);
  const motion = () => page.evaluate(() => ({
    progress: getComputedStyle(document.querySelector('.site-header'), '::after').animationName,
    transitionName: getComputedStyle(document.querySelector('.site-header')).viewTransitionName,
  }));
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  expect(await motion()).toEqual({ progress: 'scroll-progress', transitionName: 'site-header' });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  expect(await motion()).toEqual({ progress: 'none', transitionName: 'none' });
});

test('home leads with NJIT office work and keeps Echo Mountain as the visual showcase', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('.operations__card h3')).toHaveText(['Registration Reconciliation', 'Pledge Reminder Automation', 'ZipHeatMap']);
  await expect(page.locator('.flagship .eyebrow')).toHaveText('Visual showcase');
  const order = await page.locator('#main > section').evaluateAll(sections => sections.map(section => section.className.split(' ')[0]));
  expect(order.indexOf('operations')).toBeLessThan(order.indexOf('flagship'));
  const featured = await page.locator('.featured-card h3').allTextContents();
  expect(featured).toHaveLength(3);
  expect(featured).not.toContain('ZipHeatMap');
  expect(featured).not.toContain('Echo Mountain V3');
  await page.locator('.operations__card').first().getByRole('link').click();
  await expect(page).toHaveURL(/\/work\/registration-reconciliation\/$/);
  await expect(page.locator('.project-directory nav[aria-label="Core projects"] a').first()).toHaveText('Registration Reconciliation');
});

test('visible text is never smaller than 12px', async ({ page }) => {
  for (const width of [320, 375, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ['./', './work/', './experience/', './background/', './contact/', './work/zipheatmap/']) {
      await page.goto(path);
      await expect(page.locator('main')).toBeVisible();
      const small = await page.evaluate(() => {
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const found = [];
        while (walker.nextNode()) {
          const node = walker.currentNode.parentElement;
          if (walker.currentNode.data.trim() && node.checkVisibility() && parseFloat(getComputedStyle(node).fontSize) < 12) found.push(walker.currentNode.data);
        }
        return found;
      });
      expect(small, `${path} at ${width}`).toEqual([]);
      expect(await noOverflow(page), `${path} at ${width}`).toBe(true);
    }
  }
});

test('entrances finish within 300ms and the accordion opens smoothly', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  for (const [path, selector] of [['./', '.hero-copy > *, .hero .project-landscape'], ['./work/', '.page-hero__icon, .page-hero h1, .page-hero p']]) {
    await page.goto(path);
    const ends = await page.locator(selector).evaluateAll(nodes => nodes.map(node => { const s = getComputedStyle(node); return Math.round((parseFloat(s.animationDuration) + parseFloat(s.animationDelay)) * 1000); }));
    expect(ends.length).toBeGreaterThan(2);
    expect(Math.min(...ends)).toBeGreaterThan(0);
    expect(Math.max(...ends)).toBeLessThanOrEqual(300);
  }
  const details = page.locator('#development details');
  const heights = async () => details.evaluate(node => new Promise(resolve => {
    const seen = [];
    const start = performance.now();
    node.querySelector('summary').click();
    const step = () => { seen.push(Math.round(node.getBoundingClientRect().height)); if (performance.now() - start < 500) requestAnimationFrame(step); else resolve(seen); };
    requestAnimationFrame(step);
  }));
  const opening = await heights();
  expect(new Set(opening).size).toBeGreaterThan(3);
  await expect(details.locator('dd').first()).toBeVisible();
  const closing = await heights();
  expect(closing.at(-1)).toBeLessThan(opening.at(-1));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  expect(new Set(await heights()).size).toBeLessThanOrEqual(2);
});

test('the branded 404 page links back into the portfolio', async ({ page }) => {
  await page.goto('./404.html');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('This page isn’t here.');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  await page.getByRole('link', { name: 'See all projects' }).click();
  await expect(page).toHaveURL(/\/work\/$/);
});

test('Built-in property names in the hash do not break the home page', async ({ page }) => {
  for (const hash of ['constructor', '__proto__', 'toString']) {
    await page.goto(`./?case=${hash}#${hash}`);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  }
});
