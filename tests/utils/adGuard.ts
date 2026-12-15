import { Page } from '@playwright/test';

const VIGNETTE_HASH = '#google_vignette';

// Google's full-page interstitial hijacks navigation and sets the URL hash to #google_vignette.
// Close it through the dismiss button inside the ad frame so the original navigation can continue.
async function dismissVignette(page: Page): Promise<void> {
  const deadline = Date.now() + 15000;
  while (Date.now() < deadline && !page.isClosed() && page.url().includes(VIGNETTE_HASH)) {
    for (const frame of page.frames()) {
      if (frame === page.mainFrame()) continue;
      const button = frame.locator('#dismiss-button');
      if (await button.isVisible().catch(() => false)) {
        await button.click({ timeout: 2000 }).catch(() => {});
      }
    }
    await page.waitForTimeout(500).catch(() => {});
  }
}

export function guardAgainstVignette(page: Page): void {
  let running = false;
  page.on('framenavigated', frame => {
    if (frame !== page.mainFrame() || running || !frame.url().includes(VIGNETTE_HASH)) return;
    running = true;
    dismissVignette(page)
      .catch(() => {})
      .finally(() => { running = false; });
  });
}
