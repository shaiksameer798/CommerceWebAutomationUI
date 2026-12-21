import { Page, Locator, expect } from '@playwright/test';
import { count } from 'console';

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



    async productDetails()
    {


        let productImages: Locator = this.page.locator('.productinfo img');

        await expect(productImages).not.toHaveCount(0);
        console.log('Product images count:', await productImages.count());


        let product: Locator = this.page.locator('.productinfo');

     for (let i = 0; i < await productImages.count(); i++) 
    {
   const image = product.nth(i).locator('img');
  await expect(image).toBeVisible({timeout: 15000});

     await expect.poll(async () => image.evaluate((img: HTMLImageElement) =>img.complete && img.naturalWidth > 0),{ timeout: 15000 }).toBe(true);



     let name = await product.nth(i).locator('p').textContent();
     console.log(`Product ${i + 1} name: ${name}`);

 expect(product.nth(i).locator('p')).toBeVisible();
     expect(name).not.toBeNull();



//      let price=await product.nth(i).locator('h2').textContent();
//      console.log(`Product ${i + 1} price: ${price}`);
//     await  expect(product.nth(i).locator('h2')).toBeVisible();
    

//          let rs:String[]=price?.split(' ') || [];
//          console.log(`Product ${i + 1} price parts:`, rs[1]);
//          expect(Number(rs[1])).toBeGreaterThan(0);
const priceLocator = product.nth(i).locator('h2');

// 1. Verify price is visible
await expect(priceLocator).toBeVisible();

// 2. Get price text
const price = (await priceLocator.textContent())?.trim() ?? '';

 console.log(`Product ${i + 1} price: ${price}`);

// 3. Validate price format (Rs. 500)
expect(price).toMatch(/^Rs\.\s*\d+(\.\d{1,2})?$/);

// 4. Extract numeric value
const numericPrice = Number(price.replace('Rs.', '').trim());

// 5. Verify price is greater than zero
expect(numericPrice).toBeGreaterThan(0);





         }







    }







}