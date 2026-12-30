import { Page, expect } from '@playwright/test';
import Logger from '../utils/Logger';
import type { Locator } from '@playwright/test';

export default class AddReviewOnProduct {
    

    constructor(private page: Page) {
    }



     async addReview(review: string)
      {
         
 

        await this.page.getByRole('link',{name:'Products'}).click();

        await expect(this.page.getByText('All Products')).toBeVisible();

        await this.page.getByRole('link', { name: 'View Product' }).first().click();


        await  expect(this.page.getByText('Write Your Review')).toBeVisible();

          await this.page.getByPlaceholder('Add Review Here!').fill(review);


          await this.page.getByPlaceholder('Your Name').fill('Test User');
         await this.page.getByPlaceholder('Email Address', { exact: true }).fill('testuser@example.com');

      

     await this.page.getByRole('button', { name: 'Submit' }).click();

     await expect(this.page.getByText('Thank you for your review')).toBeVisible();

      }



}