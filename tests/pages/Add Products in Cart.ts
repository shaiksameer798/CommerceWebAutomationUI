import { Page, expect } from '@playwright/test';
import Logger from '../utils/Logger';
import type { Locator } from '@playwright/test';

export default class AddProductsInCartPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }


  async addProductToCart() {

     await this.page.locator('.single-products').first().hover();

     await this.page.locator('.product-overlay .add-to-cart').first().click();


     await expect(this.page.getByText('Added!')).toBeVisible();

     await this.page.getByRole('button', { name: 'Continue Shopping'}).click();

      await this.page.locator('.single-products').nth(1).hover();
     await this.page.locator('.product-overlay .add-to-cart').nth(1).click();
    
     await this.page.getByRole('link', { name: 'View Cart' }).click();
     
     await expect(this.page).toHaveURL('https://automationexercise.com/view_cart');
    
     const cartdiscriptionLoc:Locator=this.page.locator('.cart_description h4');

     let description:string[]= await cartdiscriptionLoc.allTextContents();

       


          let cartPriceLoc:Locator=this.page.locator('.cart_price');
          let prices:string[]= await cartPriceLoc.allTextContents();
        

          let cartQuantityLoc:Locator=this.page.locator('.cart_quantity');
          let quantities:string[]= await cartQuantityLoc.allTextContents();
         
          let cartTotalLoc:Locator=this.page.locator('.cart_total');
          let cartTotals:string[]= await cartTotalLoc.allTextContents();

        for(let i=0;i<prices.length;i++)
          {

                 let ds:string[]=prices[i].trim().split(" ");
                 
              const price = parseInt(ds[1]);
              const quantity = parseInt(quantities[i]);
              const expectedTotal = price * quantity;

              const total = parseInt(cartTotals[i].trim().split(" ")[1]);

              expect(expectedTotal).toBe(total);
             
          }

   

        
  }
    
}