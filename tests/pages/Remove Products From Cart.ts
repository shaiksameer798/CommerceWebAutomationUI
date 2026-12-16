import { Page, expect, Locator } from '@playwright/test';
import Logger from '../utils/Logger';
import { reuse } from '../utils/reuse';
import { Product } from '../utils/Product';


export default class removeproduct{

   readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

   async navigateproductpage()
     {

    await this.page.getByRole('link', { name: 'Products' }).click();

   
    await expect(this.page).toHaveURL(/\/products$/);

    await expect(this.page.getByText('All Products')).toBeVisible();


     }

     async RemoveProductFromCart()
     {

        await this.page.getByRole('link', { name: ' Cart' }).click();
        await expect(this.page).toHaveURL(/\/view_cart/);
        await this.deleteAllCartRows();
     }

     // The page removes a row before the server finishes the delete, so wait for the delete response
     private async deleteAllCartRows()
     {
        const rows = this.page.locator("tr[id*='product-']");
        let rowCount = await rows.count();

        while (rowCount > 0)
        {
            const deleted = this.page.waitForResponse(res => res.url().includes('/delete_cart/'));
            await rows.first().locator('.cart_quantity_delete').click();
            await deleted;
            await expect(rows).toHaveCount(rowCount - 1);
            rowCount = await rows.count();
        }
     }

     // Empties the shared account's cart (verified against the server) and returns to the home page
     async clearCart()
     {
        const rows = this.page.locator("tr[id*='product-']");

        await expect(async () => {
            await this.page.goto('/view_cart', { waitUntil: 'domcontentloaded' });
            await this.deleteAllCartRows();
            await this.page.goto('/view_cart', { waitUntil: 'domcontentloaded' });
            await expect(rows).toHaveCount(0, { timeout: 3000 });
        }).toPass({ timeout: 60000 });

        await this.page.goto('/', { waitUntil: 'domcontentloaded' });
     }

     // Cart changes from earlier tests can land late on the server and remove items added afterwards,
     // so add the products, check the cart really holds them, and start over if it doesn't
     async fillCartFresh(reuse: reuse): Promise<Product[]>
     {
        const maxAttempts = 3;
        for (let attempt = 1; ; attempt++) {
            await this.clearCart();
            const products = await reuse.validateMultipleProducts();

            const rows = this.page.locator("tr[id*='product-']");
            await expect(async () => {
                await this.page.goto('/view_cart', { waitUntil: 'domcontentloaded' });
                await expect(rows.first()).toBeVisible({ timeout: 5000 });
            }).toPass({ timeout: 45000 });
            const names = (await rows.locator('.cart_description h4').allTextContents()).map(n => n.trim());
            const expected = products.map(p => p.name);

            if (JSON.stringify(names) === JSON.stringify(expected)) return products;

            if (attempt === maxAttempts) {
                throw new Error(`Cart does not match added products after ${maxAttempts} attempts. Expected: ${expected.join(', ')}. Found: ${names.join(', ')}`);
            }
            Logger.info(`Cart mismatch (found: ${names.join(', ')}), restarting cart setup (attempt ${attempt}/${maxAttempts})`);
            await this.page.waitForTimeout(3000 * attempt);
        }
     }




      
        
}