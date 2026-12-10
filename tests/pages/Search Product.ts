import { Page, expect, Locator } from '@playwright/test';


export default class SearchProductPage {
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

     async searchProduct(product:string)
     {

     await this.page.getByPlaceholder('Search Product').fill(product);
     await this.page.locator('button[id=\'submit_search\']').click();


     await  expect(this.page.getByText('Searched Products')).toBeVisible();


this.page.locator('.features_items').isVisible();
     const names:Locator=this.page.locator('.single-products p');
     let  titles:String[]=await names.allTextContents();

     console.log(titles);
     for(let i of titles)
     {

     
        if(i.toLocaleLowerCase().includes(product.toLocaleLowerCase()))
        {
   console.log(`Found matching product: ${i}`);
        }
        else
        {
          console.log(`No match for product: ${i}`);
        }

     }


     const vis:Locator= this.page.locator('.single-products');

       for(let i=0;i<await vis.count();i++)
       {

         expect(await vis.nth(i).isVisible()).toBeTruthy();
       }


     }





}