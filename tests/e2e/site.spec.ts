import { test, expect } from '@playwright/test';

const routes = [
  ['/en/', 'Artyom Nesin'],
  ['/en/contacts/', "Let's talk"],
] as const;

test('both English pages hydrate without runtime or console errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  for (const [path, text] of routes) {
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('main h1')).toContainText(text);
    await expect(page.locator('main')).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test('legacy Russian routes redirect to English and preserve section links', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('cv_lang', 'ru'));
  await page.goto('/ru/#projects');
  await expect(page).toHaveURL(/\/en\/#projects$/);
  await expect(page.locator('main h1')).toContainText('Artyom Nesin');
  await expect(page.getByRole('link', { name: 'RU', exact: true })).toHaveCount(0);
});

test('theme preference persists across reload', async ({ page }) => {
  await page.goto('/en/');
  await page.getByRole('button', { name: 'Light theme' }).click();
  await expect(page.locator('body')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('body')).toHaveAttribute('data-theme', 'light');
});

test('legacy Russian query displays the English profile', async ({ page }) => {
  await page.goto('/?lang=ru#top');
  await expect(page).toHaveURL(/\/\?lang=ru#top$/);
  await expect(page.locator('main h1')).toContainText('Artyom Nesin');
});

test('skip link is keyboard reachable and reduced motion keeps content visible', async ({ page }) => {
  await page.goto('/en/');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('#experience .job').first()).toHaveCSS('opacity', '1');
  await expect(page.locator('#experience .job').first()).toHaveCSS('transition-duration', '1e-05s');
});

test('main and contacts pages fit narrow phone widths without horizontal overflow', async ({ page }) => {
  for (const width of [320, 375, 1280]) {
    await page.setViewportSize({ width, height: 820 });
    for (const [path] of routes) {
      await page.goto(path);
      const dimensions = await page.evaluate(() => ({ document: document.documentElement.scrollWidth, viewport: innerWidth }));
      expect(dimensions.document, `${path} at ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
    }
  }
});

test('current CV PDFs are served as real PDF files', async ({ request }) => {
  for (const path of ['/Artyom_Nesin_Fullstack_CV_EN.pdf', '/Artyom_Nesin_Backend_CV_EN.pdf']) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/pdf');
    expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
  }
});

test('static routes include real page content when JavaScript is disabled', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  for (const [path, text] of routes) {
    await page.goto(path);
    await expect(page.locator('main h1')).toContainText(text);
    await expect(page.locator('main a[href^="mailto:"]')).toBeVisible();
    if (!path.includes('contacts')) {
      await expect(page.getByRole('img', { name: 'Portrait of Artyom Nesin' })).toBeVisible();
      await expect(page.locator('#about')).toContainText('100,000+');
      await expect(page.locator('#about')).toContainText('97%');
      await expect(page.locator('#experience .job').first()).toHaveCSS('opacity', '1');
      await expect(page.getByRole('link', { name: 'Download Backend CV' })).toHaveAttribute('download', '');
      await expect(page.getByRole('link', { name: 'Download Fullstack CV' })).toHaveAttribute('download', '');
    }
  }
  await context.close();
});

test('copy buttons announce success and clipboard failures', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (text: string) => {
      (window as unknown as { copiedValue: string }).copiedValue = text;
    } } });
  });
  for (const [path] of routes) {
    await page.goto(path);
    const button = page.getByRole('button', { name: /Copy Location/ });
    await button.scrollIntoViewIfNeeded();
    await button.click();
    await expect(button.locator('[aria-live]')).toHaveText('Copied');
    expect(await page.evaluate(() => (window as unknown as { copiedValue: string }).copiedValue)).toBe('Batumi, Georgia');
    await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async () => { throw new Error('Permission denied'); } } }));
    await button.click();
    await expect(button.locator('[aria-live]')).toHaveText('Copy failed');
  }
});

test('blocked storage does not break either English page', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.addInitScript(() => Object.defineProperty(window, 'localStorage', { get() { throw new Error('Storage blocked'); } }));
  for (const [path] of routes) {
    await page.goto(path);
    await page.getByRole('button', { name: 'Light theme' }).click();
    await expect(page.locator('body')).toHaveAttribute('data-theme', 'light');
  }
  expect(errors).toEqual([]);
});

test('legacy contacts redirect to English and link back to the profile', async ({ page }) => {
  await page.goto('/ru/contacts/');
  await expect(page).toHaveURL(/\/en\/contacts\/$/);
  await page.locator('.logo').click();
  await expect(page).toHaveURL(/\/en\/$/);
  await expect(page.getByRole('button', { name: 'Back to top' })).toHaveAttribute('tabindex', '-1');
});
