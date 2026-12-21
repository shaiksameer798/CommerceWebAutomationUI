import { Page, Locator, expect } from '@playwright/test';

export default class VerifyBrandProductsAndProductDetails {
  

    constructor(private page: Page) {
  
    }


    async selectproducts(product:string) {

   const branditems = this.page.locator('.brands-name li a');


await expect(branditems).not.toHaveCount(0); 
console.log('Brand count:', await branditems.count());

const sd = await branditems.allTextContents();

console.log('Brand names:', sd);
    
for (let i = 0; i < await branditems.count(); i++) {
const brand = branditems.nth(i);
const name = (await brand.textContent())?.trim();
  const href = await brand.getAttribute('href');

     if(href?.includes(product)) {
       console.log(`Brand: ${name}, Href: ${href}`);
       await brand.click();
        expect(href).toMatch(/^\/brand_products\/.+$/);
       break;
     }

   
 
  }


await expect(this.page.getByRole('heading', {name: `Brand - ${product} Products`, exact: true})).toBeVisible();

   const products:Locator=this.page.locator('.features_items .product-image-wrapper');

   await expect(products).not.toHaveCount(0);
   console.log('Product count:', await products.count());


     for (let i = 0; i < await products.count(); i++) {


         expect(await products.nth(i).isVisible()).toBeTruthy();
          
     }
     
        
    


    }

}