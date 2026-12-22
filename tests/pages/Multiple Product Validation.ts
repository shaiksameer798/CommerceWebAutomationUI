import { Page, expect } from '@playwright/test';

import { Product } from '../utils/Product';
import { expectProductCategory } from '../utils/productAssertions';

export default class MultipleProductValidation {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

     async multipleProductsValidation(expectedProducts: Product[])
     {

    await this.page.getByRole('link', { name: ' Cart' }).click();
    const rows=this.page.locator("tr[id*='product-']");
    await expect(rows).toHaveCount(expectedProducts.length);

       for(let i=0;i<expectedProducts.length;i++)
       {

        const row = rows.nth(i);

      await  expect( row.locator(".cart_description h4")).toHaveText(expectedProducts[i].name)
await expectProductCategory(row.locator('.cart_description p'), expectedProducts[i].category);

        let price = await row.locator(".cart_price p").textContent();
        let rs = price?.replace('Rs.', '').trim();
        let quantity = await row.locator(".cart_quantity button").textContent();
    
      expect(rs).toBe(expectedProducts[i].price.toString());
         expect(quantity).toBe(expectedProducts[i].quantity.toString());

        
       }
          
     }
           



         

        

    
}