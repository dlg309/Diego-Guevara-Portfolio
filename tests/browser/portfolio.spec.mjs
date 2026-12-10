<<<<<<< HEAD
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';

const site = JSON.parse(readFileSync('src/content/site.json', 'utf8'));
const assetPath = path => path.replace('./assets/', './');
const projects = JSON.parse(readFileSync('src/content/projects.json', 'utf8'));

test('legacy links, V1/V3 evidence, and every disclosure remain accessible', async ({ page, request }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('./case-studies/#alpfa');
  await expect(page).toHaveURL(/\/work\/#alpfa$/);
  await expect(page.locator('#alpfa .case-trigger')).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('.nav-link')).toHaveCount(5);
  await expect(page.locator('#alpfa .case-body')).toContainText('AnabhayanA');
  await expect(page.locator('#alpfa .case-body')).toContainText('partner-authored');
  for (const project of projects) {
    await page.goto(`./work/#${project.id}`);
    const card = page.locator(`#${project.id}`);
    await expect(card.locator('.case-trigger')).toHaveAttribute('aria-expanded', 'true');
    await expect(card.locator('.case-body')).toBeVisible();
    if (await card.locator('.more-screens').count()) await card.locator('.more-screens > summary').click();
    for (const image of await card.locator('img').all()) {
      expect((await request.get(new URL(await image.getAttribute('src'), page.url()).href)).ok()).toBe(true);
      expect(await image.getAttribute('alt')).toBeTruthy();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    // Image-free entries can finish loading before the reveal animation ends.
    await expect(card).toHaveCSS('opacity', '1');
    await expect(card.locator('.case-panel')).toHaveCSS('opacity', '1');
    expect((await new AxeBuilder({ page }).analyze()).violations, project.id).toEqual([]);
  }
  await page.goto('./work/');
  const v3 = page.locator('#echo-mountain-v3');
  await v3.locator('.case-trigger').click();
  await expect(v3).toContainText('standalone save/restart checks remain open');
  await expect(v3.locator('.case-sections h3').nth(3)).toHaveText('04. Architecture');
  await expect(v3.locator('.case-flow li')).toHaveCount(3);
  await expect(v3.locator('.case-flow')).toContainText('historical completed-run replay/account paths remain separate');
  await expect(v3.locator('.case-media video')).toHaveCount(1);
  await expect(v3.locator('.project-media video')).toHaveCount(1);
  await expect(v3.locator('.case-media img')).toHaveCount(6);
  await expect(v3.locator('.more-screens')).toHaveCount(1);
  expect(await v3.locator('.case-media img').evaluateAll(images => images.map(image => image.getAttribute('src').split('/').pop()))).toEqual([
    'echo-v3-menu.jpg',
    'echo-v3-switchyard.jpg',
    'echo-v3-west-ridge.jpg',
    'echo-v3-rider-gallery.jpg',
    'echo-v3-board-customizer.jpg',
    'echo-v3-settings.jpg',
  ]);
  const thumbnailGap = await v3.locator('.media-viewport').evaluate(frame => Math.abs(frame.getBoundingClientRect().height - frame.querySelector('video').getBoundingClientRect().height));
  expect(thumbnailGap).toBeLessThan(2);
  await expect(v3.getByRole('link', { name: 'Play Echo Mountain V3' })).toHaveCount(0);
  await expect(v3.locator('.case-body')).toContainText('coding-agent assistance');
  await expect(page.locator('#echo-mountain').getByRole('link', { name: 'Play Echo Mountain V1' })).toHaveAttribute('href', 'https://dlg309.github.io/Echo-Mountain/');
  expect(errors).toEqual([]);
});

test('V3 video loads inline in card and expanded case study; screenshot fallback remains', async ({ page, request }) => {
  const v3 = projects.find(project => project.id === 'echo-mountain-v3');
  const workPath = path => assetPath(path).replace('./', '../');
  const response = await request.head(assetPath(v3.demoVideo.src));
  expect(response.ok()).toBe(true);
  expect(response.headers()['content-type']).toContain('video/mp4');

  await page.goto('./work/');
  const card = page.locator('#echo-mountain-v3');
  const preview = card.locator('.project-media video');
  await expect(preview).toHaveAttribute('poster', workPath(v3.image.src));
  await expect(preview).toHaveAttribute('src', workPath(v3.demoVideo.src));
  await expect(preview).toHaveAttribute('aria-label', 'Echo Mountain V3 gameplay demo');
  await expect(preview.locator('track')).toHaveCount(0);
  expect(await preview.evaluate(node => ({ controls: node.controls, playsInline: node.playsInline, autoplay: node.autoplay }))).toEqual({ controls: true, playsInline: true, autoplay: false });
  await preview.evaluate(node => node.load());
  await expect.poll(() => preview.evaluate(node => node.readyState), { timeout: 10000 }).toBeGreaterThanOrEqual(1);

  await card.locator('.case-trigger').click();
  const expanded = card.locator('.case-media video');
  await expect(expanded).toBeVisible();
  await expect(expanded).toHaveAttribute('poster', workPath(v3.image.src));
  await expect(expanded).toHaveAttribute('src', workPath(v3.demoVideo.src));
  await expect(expanded.locator('track')).toHaveCount(0);
  expect(await expanded.evaluate(node => node.controls && node.playsInline && !node.autoplay)).toBe(true);

  const v1 = page.locator('#echo-mountain');
  await expect(v1.locator('.project-media img')).toHaveCount(1);
  await expect(v1.locator('.project-media video')).toHaveCount(0);
  await v1.locator('.case-trigger').click();
  await expect(v1.locator('.case-media img')).toHaveCount(4);
  await expect(v1.locator('.case-media video')).toHaveCount(0);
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
      expect(tokens).toEqual(['#061933', '#0c2649', '#102f59', '#e2e8f0', '1.05rem']);
      if (route === 'work/') {
        await expect(page.locator('#work .section-header__widget')).toHaveCount(0);
      }
      if (route === 'contact/') {
        await expect(page.locator('#contact .contact-hero h1')).toHaveText('Let’s make something useful.');
        await expect(page.getByRole('link', { name: 'Email Diego' })).toHaveCSS('background-color', 'rgb(255, 255, 255)');
      }
    }
  }
});

test('editorial headers show all work and sync role and background focus', async ({ page }) => {
  await page.goto('./work/');
  const work = page.locator('#work');
  await expect(work.getByRole('heading', { level: 1 })).toHaveText('Projects with a purpose.');
  await expect(work.locator('.section-header__choice, .section-header__widget')).toHaveCount(0);
  await expect(work.locator('.section-header__index')).toHaveText('SELECTED WORK');
  await expect(work.locator('.section-header__visual')).toBeVisible();
  await expect(work.locator('.project-card:visible')).toHaveCount(site.projectOrder.length);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  await page.goto('./experience/');
  const experience = page.locator('#experience');
  const roles = experience.locator('.section-header__choice');
  await roles.nth(1).focus();
  await page.keyboard.press('Enter');
  await expect(roles.nth(1)).toHaveAttribute('aria-pressed', 'true');
  await expect(experience.locator('#role-detail h2')).toHaveText('Waiter');
  await expect(experience.locator('.role-choice').nth(1)).toHaveAttribute('aria-pressed', 'true');
  await experience.locator('.role-choice').nth(2).click();
  await expect(roles.nth(2)).toHaveAttribute('aria-pressed', 'true');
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
  const lastCard = page.locator('.layout-preview');
  await expect(lastCard).toHaveClass(/reveal-pending/);
  await lastCard.getByRole('link').first().focus();
  await expect(lastCard).not.toHaveClass(/reveal-pending/);
  await page.goto('./work/');
  const last = page.locator('#rps');
  await expect(last).toHaveClass(/reveal-pending/);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.reveal-pending')).toHaveCount(0);
  expect(await last.evaluate(node => getComputedStyle(node).opacity)).toBe('1');
  expect(await last.evaluate(node => getComputedStyle(node).transform)).toBe('none');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(last).toHaveClass(/reveal-pending/);
  await last.scrollIntoViewIfNeeded();
  await expect(last).not.toHaveClass(/reveal-pending/);
  await expect.poll(() => last.evaluate(node => getComputedStyle(node).opacity)).toBe('1');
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
  await last.locator('.case-trigger').focus();
  const focus = await last.locator('.case-trigger').evaluate(node => { const s = getComputedStyle(node); return { style: s.outlineStyle, width: s.outlineWidth }; });
  expect(focus).toEqual({ style: 'solid', width: '2px' });
});

test('pages, assets, project navigation, and accessibility', async ({ page, request }, testInfo) => {
  // Axe scrolls through the page; scan settled content, not intermediate fades.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Diego Guevara');
  await expect(page.locator('.featured-card')).toHaveCount(3);
  await expect(page.locator('.featured-card').first()).toContainText('ZipHeatMap');
  await expect(page.locator('.project-card')).toHaveCount(0);
  await expect(page.locator('.nav-link[aria-current="page"]')).toHaveText('Home');
  expect((await new AxeBuilder({ page }).analyze()).violations, 'home').toEqual([]);
  if (testInfo.project.name === 'desktop') {
    await page.locator('.landscape-project[href="./work/#tempo"]').click();
    await expect(page).toHaveURL(/\/work\/#tempo$/);
    await expect(page.locator('#tempo .case-trigger')).toHaveAttribute('aria-expanded', 'true');
  } else {
    await expect(page.locator('.project-landscape')).toHaveCount(0);
  }
  await page.goto('./work/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Projects with a purpose.');
  await expect(page.locator('.nav-link[aria-current="page"]')).toHaveText('Work');
  await expect(page.locator('.project-card')).toHaveCount(site.projectOrder.length);
  await expect(page.locator('.project-card__facts')).toHaveCount(site.projectOrder.length);
  for (const card of await page.locator('.project-card').all()) await expect(card.locator('.project-card__facts li')).toHaveCount(3);
  expect((await new AxeBuilder({ page }).analyze()).violations, 'work').toEqual([]);
  await expect(page.locator('.project-card').filter({ hasText: 'Echo Mountain V1' }).getByRole('link', { name: 'Play Echo Mountain V1' })).toHaveAttribute('href', 'https://dlg309.github.io/Echo-Mountain/');
  for (const image of await page.locator('.project-card img').all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate(node => node.complete && node.naturalWidth > 0)).toBe(true);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  for (const path of [site.resume, site.resumeDetailed]) {
    const response = await request.get(assetPath(path));
    expect(response.ok()).toBe(true);
    expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
  }
  const icon = await page.locator('link[rel="icon"]').getAttribute('href');
  expect((await request.get(new URL(icon, page.url()).href)).ok()).toBe(true);
  expect((await request.get('./visuals/portfolio-social.png')).ok()).toBe(true);
  await page.getByRole('button', { name: 'Contribution & evidence for ALPFA NJIT App' }).click();
  await expect(page.locator('#alpfa .case-trigger')).toHaveAttribute('aria-expanded', 'true');
  for (const route of ['work/', 'background/', 'experience/', 'contact/']) {
    await page.goto(`./${route}`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.locator('.nav-link[aria-current="page"]')).toHaveCount(1);
    const accessibility = await new AxeBuilder({ page }).analyze();
    expect(accessibility.violations, route).toEqual([]);
  }
  await page.goto('./#work');
  await expect(page).toHaveURL(/\/work\/$/);
  await page.goto('./#alpfa');
  await expect(page).toHaveURL(/\/work\/#alpfa$/);
  await expect(page.locator('#alpfa .case-trigger')).toHaveAttribute('aria-expanded', 'true');
  expect(errors).toEqual([]);
});

for (const reducedMotion of ['no-preference', 'reduce']) {
  test(`accordion respects motion preference (${reducedMotion})`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto('./work/');
    const trigger = page.locator('#alpfa .case-trigger');
    await trigger.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => performance.getEntriesByType('resource').some(entry => entry.name.includes('/CaseDetails-')));
    const opening = await trigger.evaluate(async button => {
      button.click();
      await new Promise(requestAnimationFrame);
      const panel = document.querySelector('#alpfa .case-panel');
      const animation = panel.getAnimations().find(item => item.animationName === 'case-study-open');
      if (!animation) return null;
      const duration = animation.effect.getTiming().duration;
      animation.pause();
      animation.currentTime = duration / 3;
      await new Promise(requestAnimationFrame);
      const height = panel.getBoundingClientRect().height;
      const natural = panel.querySelector('.case-measure').getBoundingClientRect().height;
      animation.play();
      return { duration, height, natural };
    });
    if (reducedMotion === 'reduce') {
      expect(opening).toBeNull();
    } else {
      expect(opening).not.toBeNull();
      expect(opening.duration).toBe(480);
      expect(opening.height).toBeGreaterThan(0);
      expect(opening.height).toBeLessThan(opening.natural * .9);
    }
    const panel = page.locator('#alpfa .case-panel');
    await expect.poll(() => panel.evaluate(node => Math.abs(node.getBoundingClientRect().height - node.querySelector('.case-measure').getBoundingClientRect().height))).toBeLessThan(2);
    await trigger.focus();
    await page.keyboard.press('Enter');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(panel).toBeHidden();
  });
}

test('cold lazy load and gallery stay measured across scrolling and rapid toggles', async ({ page }) => {
  await page.route('**/CaseDetails-*.js', async route => {
    await new Promise(resolve => setTimeout(resolve, 550));
    await route.continue();
  });
  await page.goto('./work/');
  const trigger = page.locator('#alpfa .case-trigger');
  await trigger.evaluate(node => node.click());
  await expect(page.locator('#alpfa .case-body')).toBeAttached();
  const panel = page.locator('#alpfa .case-panel');
  const measured = () => panel.evaluate(node => Math.abs(node.getBoundingClientRect().height - node.querySelector('.case-measure').getBoundingClientRect().height));
  await expect.poll(measured).toBeLessThan(2);
  await page.locator('#alpfa .more-screens > summary').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#alpfa .more-screens')).toHaveAttribute('open', '');
  await expect.poll(measured).toBeLessThan(2);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await expect(page.locator('#alpfa .more-screens')).toHaveAttribute('open', '');
  await trigger.evaluate(node => node.click());
  await expect(panel).toBeHidden();
  await trigger.evaluate(node => node.click());
  await page.waitForTimeout(80);
  await trigger.evaluate(node => node.click());
  await expect(panel).toBeHidden();
  await trigger.evaluate(node => node.click());
  await expect.poll(measured).toBeLessThan(2);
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
  await page.locator('.menu-toggle').evaluate(async menu => {
    await Promise.all(menu.getAnimations().map(animation => animation.finished.catch(() => undefined)));
  });
  if (testInfo.project.name === 'desktop') {
    const resume = await page.locator('.header-resume').boundingBox();
    const menu = await page.getByRole('button', { name: 'Open navigation menu' }).boundingBox();
    expect(resume.x + resume.width + 8).toBeLessThanOrEqual(menu.x);
  }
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


test('layout options reorder the same content and keep required links', async ({ page, request }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await expect(page.getByRole('link', { name: 'Projects first' })).toHaveAttribute('href', './layout-options/?view=cards');
  await expect(page.getByRole('link', { name: 'Experience first' })).toHaveAttribute('href', './layout-options/?view=index');
  await page.goto('./layout-options/?view=cards');
  const headings = await page.locator('#projects h3').allTextContents();
  expect(headings).toHaveLength(site.projectOrder.length);
  await expect(page.locator('#layout-sections > :first-child')).toHaveAttribute('id', 'projects-section');
  await expect(page.getByRole('link', { name: 'GitHub profile' })).toHaveAttribute('href', site.github);
  await expect(page.getByRole('link', { name: 'LinkedIn profile' })).toHaveAttribute('href', site.linkedin);
  await expect(page.getByRole('link', { name: 'Portfolio repository' })).toHaveAttribute('href', site.portfolioRepo);
  const resume = page.getByRole('link', { name: 'Open résumé (PDF)' });
  const response = await request.get(new URL(await resume.getAttribute('href'), page.url()).href);
  expect(response.ok()).toBe(true);
  const projectLinks = await page.locator('#projects .project-links a').evaluateAll(links => links.map(link => [link.textContent, link.href]));
  const facts = await page.locator('#experience-list, #credentials-list, #skills-list').allTextContents();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await page.getByRole('button', { name: 'Experience first' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#projects')).toHaveClass(/index/);
  await expect(page.getByRole('button', { name: 'Experience first' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#layout-sections > :first-child')).toHaveAttribute('id', 'experience-section');
  await expect(page).toHaveURL(/view=index/);
  await page.reload();
  await expect(page.locator('#layout-sections > :first-child')).toHaveAttribute('id', 'experience-section');
  expect(await page.locator('#projects h3').allTextContents()).toEqual(headings);
  expect(await page.locator('#projects .project-links a').evaluateAll(links => links.map(link => [link.textContent, link.href]))).toEqual(projectLinks);
  expect(await page.locator('#experience-list, #credentials-list, #skills-list').allTextContents()).toEqual(facts);
  await expect(page.locator('#projects .project-links a').first()).toHaveAttribute('href', `../work/#${site.projectOrder[0]}`);
  await expect(page.locator('#group-section')).toContainText('pending project evidence');
  await page.getByRole('link', { name: 'Projects', exact: true }).click();
  await expect(page).toHaveURL(/#projects-section$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  if (page.viewportSize().width > 760) {
    await page.setViewportSize({ width: 768, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  }
});

test('ZipHeatMap app screenshots appear in selected work and project notes', async ({ page, request }) => {
  await page.goto('./work/');
  const cardImage = page.locator('.project-card').filter({ hasText: 'ZipHeatMap' }).getByRole('img');
  await expect(cardImage).toHaveAttribute('src', /zipheatmap-map\.png$/);
  await cardImage.scrollIntoViewIfNeeded();
  await expect.poll(() => cardImage.evaluate(image => image.complete && image.naturalWidth > 0)).toBe(true);
  await page.goto('./work/#zipheatmap');
  await expect(page.locator('#zipheatmap .case-trigger')).toHaveAttribute('aria-expanded', 'true');
  const caseStudy = page.locator('#zipheatmap');
  await expect(caseStudy.locator('.case-media img').first()).toHaveAttribute('src', /zipheatmap-map\.png$/);
  await caseStudy.getByText('More screenshots').click();
  const screenshots = caseStudy.locator('.case-media img');
  await expect(screenshots).toHaveCount(8);
  for (const image of await screenshots.all()) {
    const source = await image.getAttribute('src');
    const response = await request.get(new URL(source, page.url()).href);
    expect(response.ok(), source).toBe(true);
    expect(await image.getAttribute('alt')).toBeTruthy();
  }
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
    await expect(page.locator('.hobby-list li')).toHaveCount(site.hobbies.length);
    await expect(page.locator('.skill-group')).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

    await page.goto('./layout-options/');
    await expect(page.locator('.masthead nav a')).toHaveText(['Home', 'Work', 'Experience', 'Background', 'Contact']);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});
=======
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';

const site = JSON.parse(readFileSync('src/content/site.json', 'utf8'));
const projectPages = JSON.parse(readFileSync('src/content/project-pages.json', 'utf8'));
const headings = ['Overview', 'Problem', 'Solution', 'Architecture', 'Development', 'Results', 'Evidence'];
const noOverflow = page => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);

test('Work reference workspace switches project data and keeps direct routes', async ({ page }) => {
  await page.goto('./work/');
  await expect(page.getByRole('heading',{level:1})).toHaveText('Projects with Purpose');
  await expect(page.locator('.workspace-tabs button')).toHaveCount(projectPages.length);
  await expect(page.locator('.workspace-tabs button strong')).toHaveText(projectPages.map(item => item.label));
  await expect(page.locator('.workspace-tab-icon')).toHaveText(['◇', '⌘', '⇄', '≋', '▦', '☆', '◎', '◇', '❖', '✂︎']);
  await expect(page.locator('.nav-link')).toHaveText(['Home','Work','Experience','Background','Contact']);
  await expect(page.locator('.brand small')).toHaveText('BUSINESS + TECHNOLOGY');
  await expect(page.locator('.workspace-project-heading h2')).toHaveText('Echo Mountain V3');
  await page.locator('.workspace-tabs button').filter({hasText:'Tempo AI'}).click();
  await expect(page.locator('.workspace-project-heading h2')).toHaveText('Tempo AI');
  await expect(page).toHaveURL(/project=tempo-ai/);
  await page.reload();
  await expect(page.locator('.workspace-project-heading h2')).toHaveText('Tempo AI');
  await page.getByRole('navigation',{name:'On this page'}).getByRole('link',{name:'Results',exact:true}).click();
  await expect(page).toHaveURL(/#results$/);
  await expect.poll(() => page.getByRole('navigation',{name:'On this page'}).locator('a[aria-current="location"]').textContent()).toContain('Results');
  await page.locator('.workspace-project-heading').getByRole('link').click();
  await expect(page).toHaveURL(/\/work\/tempo-ai\/$/);
  await page.goto('./work/#alpfa');
  await expect(page).toHaveURL(/\/work\/alpfa-points\/$/);
});

test('all project routes refresh into the same seven-part case study structure', async ({ page, request }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  for (const entry of projectPages) {
    const response = await page.goto('./work/' + entry.slug + '/');
    expect(response.ok(), entry.slug).toBe(true);
    await page.reload();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(entry.label);
    await expect(page.locator('.case-study-section > h2')).toHaveText(headings);
    await expect(page.locator('.case-section-nav a')).toHaveText(headings);
    await expect(page.locator('.case-decision dt')).toHaveText(['Problem encountered', 'Investigation and research', 'Alternatives considered', 'Implementation decision', 'Verification and results', 'Lessons learned']);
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
    await expect(page.getByRole('navigation', { name: 'Core projects' }).getByRole('link')).toHaveCount(6);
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
    await page.getByRole('navigation', { name: 'Earlier work and coursework' }).getByRole('link', { name: 'ZipHeatMap' }).click();
    await expect(page).toHaveURL(/\/work\/zipheatmap\/$/);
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

test('case deep links, V1/V3 distinctions and missing-media notes stay honest', async ({ page }) => {
  await page.goto('./work/echo-mountain/#architecture');
  await page.reload();
  await expect(page.locator('#architecture h2')).toHaveText('Architecture');
  await expect(page.getByRole('heading', { name: 'V2 development captures' })).toHaveCount(0);
  await expect(page.locator('#development')).toContainText('V2 was an earlier stage of V3');
  await expect(page.locator('#evidence')).toContainText('TODO [MEDIA]: add a verified gameplay recording');
  await expect(page.locator('#evidence a[href="https://github.com/dlg309/EchoMountainGame/tree/v3/asset-and-riding-refresh"]')).toHaveCount(1);
  await expect(page.locator('#evidence a[href="https://dlg309.github.io/ai-game-dev-research/"]')).toHaveCount(1);
  await expect(page.locator('.project-page__heading')).toContainText('Sunset Basin');
  await expect(page.locator('.project-page__heading')).not.toContainText('two routes');
  await page.goto('./work/echo-mountain-v1/');
  await expect(page.locator('#evidence a[href="https://dlg309.github.io/Echo-Mountain/"]')).toHaveCount(1);
  await expect(page.locator('#results')).toContainText('57 tests');
  await expect(page.locator('#results')).toContainText('TODO [VERIFY METRIC]');
  await page.goto('./work/zipheatmap/');
  await expect(page.locator('.case-media-grid img')).toHaveCount(8);
  await expect(page.locator('#results')).toContainText('no measured time-savings');
});

test('home, hub and case studies retain links, assets, headings and accessibility', async ({ page, request }, testInfo) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await expect(page.locator('#hero-title .hero-tagline')).toHaveText(site.headline);
  await expect(page.locator('.hero-eyebrow')).toHaveText(site.eyebrow);
  await expect(page.locator('.capability h2')).toHaveText(site.capabilities.map(item => item.title));
  await expect(page.locator('#flagship-title')).toHaveText('Echo Mountain V3');
  await expect(page.locator('.featured-card')).toHaveCount(3);
  if (testInfo.project.name === 'desktop') {
    await page.locator('.landscape-project[href="./work/tempo-ai/"]').click();
    await expect(page).toHaveURL(/\/work\/tempo-ai\/$/);
  }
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
      expect(tokens).toEqual(['#061933', '#0c2649', '#102f59', '#e2e8f0', '1.05rem']);
      if (route === 'work/') {
        await expect(page.locator('#work .section-header__widget')).toHaveCount(0);
      }
      if (route === 'contact/') {
        await expect(page.locator('#contact .contact-hero h1')).toHaveText('Let’s make something useful.');
        await expect(page.getByRole('link', { name: 'Email Diego' })).toHaveCSS('background-color', 'rgb(255, 255, 255)');
      }
    }
  }
});

test('editorial headers show all work and sync role and background focus', async ({ page }) => {
  await page.goto('./experience/');
  const experience = page.locator('#experience');
  const roles = experience.locator('.section-header__choice');
  await roles.nth(1).focus();
  await page.keyboard.press('Enter');
  await expect(roles.nth(1)).toHaveAttribute('aria-pressed', 'true');
  await expect(experience.locator('#role-detail h2')).toHaveText('Waiter');
  await expect(experience.locator('.role-choice').nth(1)).toHaveAttribute('aria-pressed', 'true');
  await experience.locator('.role-choice').nth(2).click();
  await expect(roles.nth(2)).toHaveAttribute('aria-pressed', 'true');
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
  const lastCard = page.locator('.layout-preview');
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
  await page.locator('.menu-toggle').evaluate(async menu => {
    await Promise.all(menu.getAnimations().map(animation => animation.finished.catch(() => undefined)));
  });
  if (testInfo.project.name === 'desktop') {
    const resume = await page.locator('.header-resume').boundingBox();
    const menu = await page.getByRole('button', { name: 'Open navigation menu' }).boundingBox();
    expect(resume.x + resume.width + 8).toBeLessThanOrEqual(menu.x);
  }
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

test('layout options reorder the same content and keep required links', async ({ page, request }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await expect(page.getByRole('link', { name: 'Projects first' })).toHaveAttribute('href', './layout-options/?view=cards');
  await expect(page.getByRole('link', { name: 'Experience first' })).toHaveAttribute('href', './layout-options/?view=index');
  await page.goto('./layout-options/?view=cards');
  const headings = await page.locator('#projects h3').allTextContents();
  expect(headings).toHaveLength(site.projectOrder.length);
  await expect(page.locator('#layout-sections > :first-child')).toHaveAttribute('id', 'projects-section');
  await expect(page.getByRole('link', { name: 'GitHub profile' })).toHaveAttribute('href', site.github);
  await expect(page.getByRole('link', { name: 'LinkedIn profile' })).toHaveAttribute('href', site.linkedin);
  await expect(page.getByRole('link', { name: 'Portfolio repository' })).toHaveAttribute('href', site.portfolioRepo);
  const resume = page.getByRole('link', { name: 'Open résumé (PDF)' });
  const response = await request.get(new URL(await resume.getAttribute('href'), page.url()).href);
  expect(response.ok()).toBe(true);
  const projectLinks = await page.locator('#projects .project-links a').evaluateAll(links => links.map(link => [link.textContent, link.href]));
  const facts = await page.locator('#experience-list, #credentials-list, #skills-list').allTextContents();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await page.getByRole('button', { name: 'Experience first' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#projects')).toHaveClass(/index/);
  await expect(page.getByRole('button', { name: 'Experience first' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#layout-sections > :first-child')).toHaveAttribute('id', 'experience-section');
  await expect(page).toHaveURL(/view=index/);
  await page.reload();
  await expect(page.locator('#layout-sections > :first-child')).toHaveAttribute('id', 'experience-section');
  expect(await page.locator('#projects h3').allTextContents()).toEqual(headings);
  expect(await page.locator('#projects .project-links a').evaluateAll(links => links.map(link => [link.textContent, link.href]))).toEqual(projectLinks);
  expect(await page.locator('#experience-list, #credentials-list, #skills-list').allTextContents()).toEqual(facts);
  await expect(page.locator('#projects .project-links a').first()).toHaveAttribute('href', `../work/#${site.projectOrder[0]}`);
  await expect(page.locator('#group-section')).toContainText('pending project evidence');
  await page.getByRole('link', { name: 'Projects', exact: true }).click();
  await expect(page).toHaveURL(/#projects-section$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  if (page.viewportSize().width > 760) {
    await page.setViewportSize({ width: 768, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  }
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

    await page.goto('./layout-options/');
    await expect(page.locator('.masthead nav a')).toHaveText(['Home', 'Work', 'Experience', 'Background', 'Contact']);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test('Work jump links keep headings below the sticky index across breakpoints', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  for (const width of [1440,768,390]) {
    await page.setViewportSize({width,height:900});
    await page.goto('./work/?project=tempo-ai');
    const link = page.getByRole('navigation',{name:'On this page'}).getByRole('link',{name:'Results',exact:true});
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
    await expect(page.getByRole('navigation',{name:'On this page'}).getByRole('link',{name:'Status & Limitations'})).toHaveAttribute('aria-current','location');
    expect(await noOverflow(page)).toBe(true);
  }
});
>>>>>>> 8063454f597b6117f514de79620a1c018a3f87af
