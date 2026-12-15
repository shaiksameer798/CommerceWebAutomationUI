
import { Page, Locator, expect } from '@playwright/test';
import Logger from '../utils/Logger';

export default class VerifyProductQuantityInCartPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }


    async verifyProductQuantityInCart(productName = 'Stylish Dress', quantity = 2) {
        const card = this.page.locator('.product-image-wrapper').filter({ hasText: productName }).first();
        await card.getByRole('link', { name: 'View Product' }).click();
        await expect(this.page).toHaveURL(/\/product_details\/\d+/);

        const info = this.page.locator('.product-information');
        await expect(info.locator('h2')).toHaveText(productName);
        const priceText = await info.locator('span', { hasText: 'Rs.' }).last().textContent();
        const price = parseInt(priceText!.replace('Rs.', '').trim(), 10);
        Logger.info(`Product price: ${price}`);

        await this.page.locator('input[name="quantity"]').fill(String(quantity));
        await this.page.getByRole('button', { name: 'Add to cart' }).click();
        await expect(this.page.locator('#cartModal')).toBeVisible();
        await this.page.getByRole('link', { name: 'View Cart' }).click();
        await expect(this.page).toHaveURL(/\/view_cart/);

        const row = this.page.locator("tr[id*='product-']").filter({ hasText: productName });
        await expect(row).toHaveCount(1);
        await expect(row.locator('.cart_quantity button')).toHaveText(String(quantity));
        await expect(row.locator('.cart_price p')).toHaveText(`Rs. ${price}`);
        await expect(row.locator('.cart_total_price')).toHaveText(`Rs. ${price * quantity}`);
        Logger.info(`Verified ${productName} quantity ${quantity} and total Rs. ${price * quantity}`);
    }



}