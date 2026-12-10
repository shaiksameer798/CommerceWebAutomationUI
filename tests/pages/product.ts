import { Page, expect, Locator } from '@playwright/test';

export  default class ProductPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

   async allproducts()
   {


await this.page.getByRole('link', { name: 'Products' }).click();

   
    await expect(this.page).toHaveURL('https://automationexercise.com/products');

    await expect(this.page.getByText('All Products')).toBeVisible();


       const sa:Locator= await this.page.locator('.features_items');
  const productnames:Locator= await this.page.locator('.productinfo p');

      const a: string[] = await productnames.allTextContents();
               
   const cleaned = a.map(text =>
  text.replace(/\s+/g, ' ').trim()
);
   console.log(cleaned);

   console.log(a.length);




    await this.page.getByRole('link', { name: 'View Product' }).first().click();

    await expect(this.page).toHaveURL("https://automationexercise.com/product_details/1");


        await expect(this.page.getByAltText('ecommerce website products').first()).toBeVisible();

await expect(
  this.page.getByText('Blue Top', { exact: true })
).toBeVisible();


       await expect(this.page.getByText('Category: Women > Tops')).toBeVisible();

        await expect(this.page.getByText('Availability: In Stock')).toBeVisible();
        await expect(this.page.getByText('Condition: New')).toBeVisible();
        await expect(this.page.getByText('Brand: Polo')).toBeVisible();
        await expect(this.page.getByText('Rs. 500')).toBeVisible();

      await this.page.pause();
   }

    
}