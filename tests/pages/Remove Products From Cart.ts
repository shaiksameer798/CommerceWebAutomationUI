import { Page, expect, Locator } from '@playwright/test';


export default class removeproduct{

   readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

   async navigateproductpage()
     {

    await this.page.getByRole('link', { name: 'Products' }).click();

   
    await expect(this.page).toHaveURL('https://automationexercise.com/products');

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
            await this.page.goto('/view_cart');
            await this.deleteAllCartRows();
            await this.page.goto('/view_cart');
            await expect(rows).toHaveCount(0, { timeout: 3000 });
        }).toPass({ timeout: 60000 });

        await this.page.goto('/');
     }




      
        
}