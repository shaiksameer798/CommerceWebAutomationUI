import { test, expect } from '@playwright/test';
import { expectProductCategory } from '../utils/productAssertions';

test('Category matches without promotional annotations', { tag: ['@regression'] }, async ({ page }) => {
  await page.setContent('<p>Women &gt; Dress</p>');

  await expectProductCategory(page.locator('p'), 'Category: Women > Dress');
});

test('Category ignores Google annotations without changing the page', { tag: ['@regression'] }, async ({ page }) => {
  await page.setContent(
    '<p>Women &gt; <span>Dress</span><span class="google-anno-skip"><span>Dress Sales</span></span></p>'
  );

  await expectProductCategory(page.locator('p'), 'Women > Dress');
  await expect(page.locator('p')).toHaveText('Women > DressDress Sales');
});

test('Category still rejects incorrect categories and unexpected non-ad text', { tag: ['@regression'] }, async ({ page }) => {
  await page.setContent('<p>Women &gt; Dress Accessories</p>');

  await expect(expectProductCategory(page.locator('p'), 'Women > Dress')).rejects.toThrow();
});
