import { Locator, Page, expect } from '@playwright/test';

import { Product } from '../utils/Product';

export default class MultipleProductValidation {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }



   
       

     async multipleProductsValidation(expectedProducts: Product[])
     {

    await this.page.getByRole('link', { name: ' Cart' }).click();




    const rows=this.page.locator("tr[id*='product-']");

    const rowcount=await rows.count();




       for(let i=0;i<rowcount;i++)
       {

        const row = rows.nth(i);

      await  expect( row.locator(".cart_description h4")).toHaveText(expectedProducts[i].name)
await expect(row.locator('.cart_description p')).toHaveText(expectedProducts[i].category.replace('Category:', '').trim());

        let price = await row.locator(".cart_price p").textContent();
        let rs = price?.replace('Rs.', '').trim();
        let quantity = await row.locator(".cart_quantity button").textContent();
    
      expect(rs).toBe(expectedProducts[i].price.toString());
         expect(quantity).toBe(expectedProducts[i].quantity.toString());

        
       }
          
     }
           



         

        

    
}