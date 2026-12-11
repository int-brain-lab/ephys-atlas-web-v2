import { expect, test } from '@playwright/test';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { copyFile, mkdir, mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

test('production packaging serves a static landing and lazy viewer with test-only development data', async ({ page }) => {
  test.setTimeout(90_000);
  const temporary = await mkdtemp(path.join(os.tmpdir(), 'atlas-production-site-test-'));
  const output = path.join(temporary, 'site');
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith('VITE_') && !key.startsWith('EPHYS_ATLAS_')));
    await promisify(execFile)('node', ['node_modules/vite/bin/vite.js', 'build', '--base', '/site/builds/test-only/', '--outDir', output], {
      cwd: process.cwd(), timeout:60_000, env: {...env, EPHYS_ATLAS_SITE_BUILD:'1',
        VITE_DATASET_CATALOG_URL:'/__real-data/catalog.json',
        VITE_PROJECTION_PACK_URL:'/atlas/projections/ibl-static-registered-v1/manifest.json',
        VITE_ATLAS_REGIONS_URL:'/site/builds/test-only/atlas/allen-ccf-2017/regions.json',
        VITE_ATLAS_REGIONS_BYTES:'657555',
        VITE_ATLAS_REGIONS_SHA256:'0b4e18949950ddd99ed98ea06c80bc469c5e1c0fb2379dcf1afa02cc66ebd8a4',
        VITE_DEFAULT_DATASET_ID:'golden_fixture', VITE_DEFAULT_RELEASE_ID:'golden-v1',
        VITE_DEFAULT_FEATURE_ID:'rms_ap', VITE_DEFAULT_REPRESENTATION:'volume',
        VITE_DEFAULT_PARCELLATION_ID:'allen'},
    });
    expect((await readdir(output)).sort()).toEqual(['assets', 'index.html']);
    const viewerScript = (await readdir(path.join(output, 'assets'))).find((file) => /^main-[A-Za-z0-9_-]+\.js$/.test(file));
    expect(viewerScript).toBeDefined();
    await mkdir(path.join(output, 'brand'));
    await copyFile('public/brand/ibl-core-logo.svg', path.join(output, 'brand/ibl-core-logo.svg'));
    await copyFile('public/favicon.png', path.join(output, 'favicon.png'));
    await mkdir(path.join(output, 'atlas/allen-ccf-2017'), { recursive: true });
    await copyFile('public/atlas/allen-ccf-2017/regions.json', path.join(output, 'atlas/allen-ccf-2017/regions.json'));
    await page.route('**/site/builds/test-only/**', async route => {
      const relative = new URL(route.request().url()).pathname.slice('/site/builds/test-only/'.length);
      const mime = relative.endsWith('.js') ? 'text/javascript' : relative.endsWith('.css') ? 'text/css'
        : relative.endsWith('.svg') ? 'image/svg+xml' : relative.endsWith('.jpg') ? 'image/jpeg'
          : relative.endsWith('.json') ? 'application/json' : 'image/png';
      await route.fulfill({body:await readFile(path.join(output, relative)), contentType:mime});
    });
    await page.route(/http:\/\/127\.0\.0\.1:4173\/(?:app\/?)?$/, async route => route.fulfill({
      body: await readFile(path.join(output, 'index.html')), contentType: 'text/html',
    }));
    const assetRequests: string[] = [];
    page.on('request', (request) => assetRequests.push(new URL(request.url()).pathname));
    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.locator('[data-landing]')).toBeVisible();
    await expect(page.locator('.atlas-app')).toHaveCount(0);
    const slices = page.locator('.landing-slices img');
    await slices.scrollIntoViewIfNeeded();
    await expect(slices).toBeVisible();
    await slices.evaluate(async (element) => {
      await (element as HTMLImageElement).decode();
    });
    expect(assetRequests).not.toContain(`/site/builds/test-only/assets/${viewerScript}`);
    expect(assetRequests.filter((pathname) => (
      pathname === '/catalog.json' || pathname.startsWith('/datasets/') || pathname.startsWith('/atlas/')
    ))).toEqual([]);
    await page.goto('/app/');
    await expect(page.locator('[data-context-field="feature"]')).toContainText('AP RMS');
    await expect(page.locator('[data-view="coronal"] .view-frame__brain-svg')).toBeVisible();
    // The site-bound default representation lands on the volume without a URL override.
    await expect(page.locator('.region-statistic-domain')).toContainText('Anatomy only');
    expect(new URL(page.url()).searchParams.has('repr')).toBe(false);
    expect(assetRequests).toContain(`/site/builds/test-only/assets/${viewerScript}`);
    expect(assetRequests).toContain('/site/builds/test-only/atlas/allen-ccf-2017/regions.json');
    expect(assetRequests).not.toContain('/atlas/allen-ccf-2017/regions.json');
    await expect(page.locator('[data-view="coronal"] path[data-allen-id]').first()).toBeVisible();
    await expect(page.locator('img[src="/site/builds/test-only/brand/ibl-core-logo.svg"]')).toBeVisible();
    expect(errors).toEqual([]);
  } finally {
    await rm(temporary, {recursive:true, force:true});
  }
});
