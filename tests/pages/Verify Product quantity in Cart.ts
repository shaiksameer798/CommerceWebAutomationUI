
import { Page, Locator, expect } from '@playwright/test';
import Logger from '../utils/Logger.ts';

export default class VerifyProductQuantityInCartPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }


    async verifyProductQuantityInCart() {
        



        await this.page.getByRole('link',{ name: 'View Product' }).nth(3).click();


        await expect(this.page).toHaveURL(
  'https://automationexercise.com/product_details/4'
);



           await this.page.locator('input[name="quantity"]').fill('2');
        await this.page.getByRole('button', { name: 'Add to cart' }).click();


        await this.page.getByRole('link', { name: 'View Cart' }).click();



        


        await expect(this.page.locator('.cart_quantity').last()).toHaveText('2');
await expect(
  this.page.locator('.cart_description > h4').last()
).toHaveText('Stylish Dress');





        
    }



}