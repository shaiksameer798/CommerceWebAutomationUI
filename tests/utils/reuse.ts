
import { Page, Locator, expect } from '@playwright/test';
import { Product } from './Product';
export class reuse {


   
          page: Page;
          constructor(page: Page) {
              this.page = page;
          }

   async navigateproductpage()
     {

    await this.page.getByRole('link', { name: 'Products' }).click();
    await expect(this.page).toHaveURL('https://automationexercise.com/products');
    await expect(this.page.getByText('All Products')).toBeVisible();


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
   async removecart(nameofproducttodelete: string)
   {

    await this.page.getByRole('link', { name: ' Cart' }).click();


    //    expect(this.page).toHaveURL('https://automationexercise.com/view_cart');


       let des:Locator=this.page.locator('.cart_description h4');
       let descriptiontext:string[]=await des.allTextContents();


      for(let i of descriptiontext)
      {
         if(i.trim()===nameofproducttodelete)
         {

            console.log(descriptiontext);
console.log(descriptiontext.indexOf(i));
console.log(await this.page.locator('.cart_delete').count());

    await this.page.locator('.cart_quantity_delete').nth(descriptiontext.indexOf(i)).click();
              
             await this.page.pause();
         }
      }

        

   }


    async removecartusingrows(nameofproducttodelete: string)
    {
            await this.page.getByRole('link', { name: ' Cart' }).click();


       let locrow:Locator=this.page.locator("tr[id*='product']");

         const rowCount = await locrow.count();

         console.log(`Row count: ${rowCount}`);

         for(let i=0;i<rowCount;i++)
         {

            if(await locrow.nth(i).locator('.cart_description h4').textContent() === nameofproducttodelete)
            {

                await locrow.nth(i).locator('.cart_quantity_delete').click();

            }
         }



         

    }
    async removecallproducts()
    {
            await this.page.getByRole('link', { name: ' Cart' }).click();


       let locrow:Locator=this.page.locator("tr[id*='product']");

         const rowCount = await locrow.count();

        

       let rows = this.page.locator("tr[id*='product']");

while (await rows.count() > 0) {
    const currentCount = await rows.count();
    await rows.first().locator('.cart_quantity_delete').click();
    console.log(`Deleted a row, current row count: ${currentCount - 1}`);

    //  await expect(rows).toHaveCount(currentCount - 1);

}


    

    }





     async validateMultipleProducts():Promise<Product[]> {
        const links = this.page.getByRole('link', { name: 'View Product' });
        const count = Math.min(await links.count(), 5);

        const hrefs: string[] = [];
        const BASE_URL = 'https://automationexercise.com';

        const products: Product[] = [];
     for (let i = 0; i < count; i++) {
            const href = await links.nth(i).getAttribute('href');
            if (href) hrefs.push(new URL(href, BASE_URL).toString());
        }
    
        // const products: Product[] = [];
    
        for (let i = 0; i < count; i++) {
    
            
             await this.page.goto(hrefs[i],{
                waitUntil: 'domcontentloaded'
             });
            const info = this.page.locator('.product-information');
            await expect(info.locator('h2')).toBeVisible();
    
            const rawCategory = await info.locator('p', { hasText: 'Category' }).textContent();
            const name = await info.locator('h2').textContent();
            const price = await info.locator('span', { hasText: 'Rs.' }).last().textContent();
            const quantity = await this.page.locator('#quantity').inputValue();
    
        products.push({
    category: rawCategory?.replace('Category:', '').trim() ?? '',
    name: name?.trim() ?? '',
    price: parseFloat(price?.replace('Rs.', '').trim() ?? '0'),
    quantity: parseInt(quantity || '0', 10),
});
    
    
           const addToCart = this.page.getByRole('button', {name: 'Add to cart'});
           await expect(async () => {
               const added = this.page.waitForResponse(res => res.url().includes('/add_to_cart/'), { timeout: 10000 });
               await addToCart.click();
               await added;
           }).toPass({ timeout: 60000 });

await expect(this.page.locator('#cartModal')).toBeVisible();

await this.page.getByRole('button', { name: 'Continue Shopping' }).click();
         
    
    
        }
    
        console.table(products);

        return products;
    }




    async validatedataonCheckoutPage(data:string[])
    {
        const addressText = data.join(' ');

    expect(addressText).toContain('Sameer Shaik');
    expect(addressText).toContain('Test Company');
    expect(addressText).toContain('Hyderabad');
    expect(addressText).toContain('90001');
    expect(addressText).toContain('India');
    expect(addressText).toContain('1234567890');

    }






      async multipleProductsValidation(expectedProducts: Product[])
     {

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