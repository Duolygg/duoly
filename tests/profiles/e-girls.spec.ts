import { test, expect } from '@playwright/test';
import { fixtureCards } from '../../src/server/teammates/profile-fixtures';
import { egirlCards, egirlPriced } from '../../src/server/seo/e-girls';
import { servePhotos } from './photo-fixture';
import { serveHeaders } from './header-fixture';
const port = Number(process.env.DUOLY_PROFILE_TEST_PORT ?? 4389);

test.beforeEach(async ({ page }) => {
  await servePhotos(page);
  await serveHeaders(page);
});

/* /e-girls on the fixture profiles: people first, real prices, one obvious next click. */
test('/e-girls: SSR, Gamer Girls only, engine prices and valid JSON-LD', async ({
  page,
  isMobile,
}) => {
  const response = await page.goto('/e-girls');
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle(
    'Play with E-Girls: Verified Gamer Girls on Voice | Duoly',
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://duoly.gg/e-girls',
  );
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    'index, follow',
  );
  await expect(page.locator('main h1')).toHaveCount(1);
  await expect(page.locator('main h1')).toHaveText('Play with an e-girl');

  /* Only Gamer Girls, in the order the page module sets. */
  const expected = egirlCards(fixtureCards({ limit: 100 })).map((c) => c.slug);
  expect(expected.length).toBeGreaterThan(0);
  const shown = await page
    .locator('[data-egirl]')
    .evaluateAll((cards) => cards.map((c) => (c as HTMLElement).dataset.egirl));
  expect(shown).toEqual(expected);

  /* People first: a face in the first screen and the first card high on the page. */
  const face = isMobile ? '.eg-strip img' : '.eg-collage img';
  const faceBox = await page.locator(face).first().boundingBox();
  expect(faceBox).not.toBeNull();
  expect(faceBox!.y + faceBox!.height).toBeLessThan(isMobile ? 844 : 900);
  const firstCard = await page.locator('[data-egirl]').first().boundingBox();
  expect(firstCard!.y).toBeLessThan(isMobile ? 1100 : 1000);

  /* Every price element equals the engine quote, in page order. */
  const minors = await page
    .locator('[data-price-minor]')
    .evaluateAll((els) =>
      els.map((e) => Number(e.getAttribute('data-price-minor'))),
    );
  expect(minors).toEqual(egirlPriced().map((c) => c.offer.amountMinor));

  /* Every JSON-LD block parses, and the Service lists the same prices. */
  const blocks = await page
    .locator('script[type="application/ld+json"]')
    .allTextContents();
  const parsed = blocks.map((b) => JSON.parse(b));
  const types = parsed.flatMap((p) =>
    p['@graph']
      ? p['@graph'].map((n: { '@type': string }) => n['@type'])
      : [p['@type']],
  );
  for (const type of ['CollectionPage', 'Service', 'FAQPage', 'BreadcrumbList'])
    expect(types).toContain(type);
  const service = parsed.find((p) => p['@type'] === 'Service');
  expect(
    service.offers.map((o: { price: string }) =>
      Math.round(Number(o.price) * 100),
    ),
  ).toEqual(minors);

  /* Wording: no rent or hire in visible copy, no dashes or ampersands in prose. */
  const text = await page.locator('main').innerText();
  expect(text).not.toMatch(/\b(rent|rental|hire|hiring)\b/i);
  expect(text).not.toMatch(/\b(girlfriend|dating)\b/i);
  const prose = await page
    .locator('article.seo-page')
    .evaluate((article) =>
      [...article.querySelectorAll('p, li, h2, h3')]
        .map((e) => e.textContent ?? '')
        .join('\n'),
    );
  expect(prose).not.toMatch(/[\u2013\u2014]| & /);

  /* No sideways scroll on either viewport. */
  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test('/e-girls: Book on a card leaves her slug for the sign-in and opens booking', async ({
  page,
  context,
}) => {
  await page.goto('/e-girls');
  const first = page.locator('[data-egirl-book]').first();
  const slug = await first.getAttribute('data-slug');
  const href = await first.getAttribute('href');
  expect(slug).toBeTruthy();
  expect(href).toMatch(/^\/\?/);
  await first.click();
  await page.waitForURL((url) => url.pathname === '/');
  const cookies = await context.cookies();
  expect(cookies.find((c) => c.name === 'duoly_pending_favorite')?.value).toBe(
    slug,
  );
});

test('/e-girls: each card books a named game and service with her', async ({
  page,
}) => {
  await page.goto('/e-girls');
  const card = page.locator('[data-egirl]').first();
  const buttons = card.locator('.eg-opt-btn');
  expect(await buttons.count()).toBeGreaterThan(0);
  for (const href of await buttons.evaluateAll((els) =>
    els.map((el) => el.getAttribute('href')),
  )) {
    expect(href).toMatch(/^\/\?game=[a-z0-9-]+&service=[a-z0-9-]+/);
  }
  await expect(buttons.first().locator('.eg-opt-title')).not.toBeEmpty();
  await expect(buttons.first().locator('.eg-opt-price strong')).toContainText(
    '€',
  );
});

test('/e-girls: game tabs switch which services a card shows', async ({
  page,
}) => {
  await page.goto('/e-girls');
  const card = page
    .locator('[data-egirl]')
    .filter({ has: page.locator('.eg-tab:nth-child(2)') })
    .first();
  const tabs = card.locator('.eg-tab');
  const panels = card.locator('.eg-opt');
  await expect(panels.first()).toBeVisible();
  await expect(panels.nth(1)).toBeHidden();
  await tabs.nth(1).click();
  await expect(panels.nth(1)).toBeVisible();
  await expect(panels.first()).toBeHidden();
  await expect(panels.nth(1).locator('.eg-opt-btn').first()).toBeVisible();
});

test('/e-girls: with profiles off the page still sells', async ({ page }) => {
  const response = await page.goto(`http://127.0.0.1:${port + 1}/e-girls`);
  expect(response?.status()).toBe(200);
  await expect(page.locator('[data-egirl]')).toHaveCount(0);
  await expect(page.locator('.eg-empty a.btn-sm')).toBeVisible();
  await expect(page.locator('main h1')).toHaveText('Play with an e-girl');
});
