import { Page, Locator, expect } from '@playwright/test';

export default class VerifyBrandProductsAndProductDetails {

  constructor(private page: Page) {}

  async selectproducts(product: string) {
    const brandItems = this.page.locator('.brands-name li a');
    await expect(brandItems).not.toHaveCount(0);

    let brandFound = false;
    for (const brand of await brandItems.all()) {
      const href = await brand.getAttribute('href');
  if (
  href &&
  decodeURIComponent(href.split('/').pop() ?? '') === product
) {
  await brand.click();
  brandFound = true;
  break;
}
    }
    expect(brandFound, `Brand "${product}" should exist in the sidebar`).toBe(true);

    await expect(this.page.getByRole('heading', { name: `Brand - ${product} Products`, exact: true })).toBeVisible();

    const products: Locator = this.page.locator('.features_items .product-image-wrapper');
    await expect(products).not.toHaveCount(0);

    for (const item of await products.all()) {
      await expect(item).toBeVisible();
    }
  }

  async validateBrandProductCards() {
    const products: Locator = this.page.locator('.features_items .productinfo');
    await expect(products).not.toHaveCount(0);

    for (const product of await products.all()) {
      const image = product.locator('img');
      await expect(image).toBeVisible({ timeout: 15000 });
      await expect.poll(
        async () => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0),
        { timeout: 15000 }
      ).toBe(true);

      const nameLocator = product.locator('p');
      await expect(nameLocator).toBeVisible();
      expect((await nameLocator.textContent())?.trim()).toBeTruthy();

      const priceLocator = product.locator('h2');
      await expect(priceLocator).toBeVisible();
      const price = (await priceLocator.textContent())?.trim() ?? '';
      expect(price).toMatch(/^Rs\.\s*\d+(\.\d{1,2})?$/);
      expect(Number(price.replace('Rs.', '').trim())).toBeGreaterThan(0);

      await expect(product.getByText('Add to cart')).toBeVisible();

    }


    await expect(this.page.locator('.brands_products')).toBeVisible();


  }
}
