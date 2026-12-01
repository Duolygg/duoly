/* global console, fetch, URL */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import process from 'node:process';
import { chromium } from '@playwright/test';
import { extractBlocks, scorePage } from './citability.mjs';

const base = process.env.SEO_BASE || 'http://127.0.0.1:4381';

/**
 * Advisory citability report. It prints a score per sitemap page and never
 * fails on a score.
 *
 * Owner decision, 1 December 2026: the citability score is a diagnostic, not a
 * build gate. As a hard floor it wrote the copy (a price, a year, "for example"
 * and "using Discord" in nearly every block), which is the repetition Google's
 * helpful content guidance warns against. The report still fails when a
 * sitemap page is unreachable, because that is a real defect.
 *
 * scripts/citability.mjs stays as a manual diagnostic; nothing else imports it.
 */
async function sitemapPaths() {
  const response = await fetch(`${base}/sitemap.xml`);
  assert.equal(response.status, 200, 'sitemap.xml is served');
  const paths = [
    ...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g),
  ].map((match) => new URL(match[1]).pathname);
  assert.ok(paths.length > 10, 'sitemap did not list the content pages');
  return paths;
}

test('citability scores (advisory, never fails on a score)', async () => {
  const paths = await sitemapPaths();
  const browser = await chromium.launch();
  const report = [];
  try {
    const page = await browser.newPage({ javaScriptEnabled: false });
    for (const path of paths) {
      const response = await page.goto(base + path);
      assert.equal(response.status(), 200, `${path}: not reachable`);
      const blocks = await page.evaluate(extractBlocks);
      if (blocks.length === 0) {
        report.push(`  n/a ${path}`);
        continue;
      }
      report.push(
        `${scorePage(blocks).average.toFixed(1).padStart(5)} ${path}`,
      );
    }
  } finally {
    await browser.close();
  }
  console.log(`Citability scores (advisory):\n${report.join('\n')}`);
});
