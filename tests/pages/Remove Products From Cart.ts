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

  let roestoremove=this.page.locator("tr[id*='product-']");


      let rowCount = await roestoremove.count();
   
          while(rowCount>0)
          {

            await roestoremove.first().locator('.cart_quantity_delete').click();
            await expect(roestoremove).toHaveCount(rowCount - 1);
            rowCount = await roestoremove.count();
          }

     }

     // Empties the shared account's cart and returns to the home page
     async clearCart()
     {
        await this.RemoveProductFromCart();
        await this.page.goto('/');
     }




      
        
}