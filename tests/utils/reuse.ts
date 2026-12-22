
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
    await expect(this.page).toHaveURL(/\/products$/);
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
     
     await expect(this.page).toHaveURL(/\/view_cart$/);
    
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

     // The site sometimes serves a "heavy load (queue full)" page instead of the content; load it again
     private async gotoUntilVisible(url: string, content: Locator) {
        await expect(async () => {
            await this.page.goto(url, { waitUntil: 'domcontentloaded' });
            await expect(content).toBeVisible();
        }).toPass({ intervals: [2000, 5000, 10000], timeout: 45000 });
     }

     async validateMultipleProducts():Promise<Product[]> {
        const links = this.page.getByRole('link', { name: 'View Product' });
        await this.gotoUntilVisible('/products', links.first());
        const count = Math.min(await links.count(), 5);

        const hrefs: string[] = [];

        const products: Product[] = [];
     for (let i = 0; i < count; i++) {
            const href = await links.nth(i).getAttribute('href');
            if (href) hrefs.push(href);
        }
    
        for (let i = 0; i < count; i++) {
    
            
            const info = this.page.locator('.product-information');
            await this.gotoUntilVisible(hrefs[i], info.locator('h2'));
    
            const rawCategory = await info.locator('p', { hasText: 'Category' }).textContent();
            const name = await info.locator('h2').textContent();
            const price = await info.locator('span', { hasText: 'Rs.' }).last().textContent();
            const quantityInput = this.page.locator('#quantity');
            await quantityInput.fill('1');
            const quantity = await quantityInput.inputValue();
    
        products.push({
    category: rawCategory?.replace('Category:', '').trim() ?? '',
    name: name?.trim() ?? '',
    price: parseFloat(price?.replace('Rs.', '').trim() ?? '0'),
    quantity: parseInt(quantity || '0', 10),
});
    
    
           const addToCart = this.page.getByRole('button', {name: 'Add to cart'});
           await expect(async () => {
               const added = this.page.waitForResponse(res => res.url().includes('/add_to_cart/') && res.ok(), { timeout: 10000 });
               await addToCart.click();
               await added;
           }).toPass({ timeout: 60000 });

await expect(this.page.locator('#cartModal')).toBeVisible();

await this.page.getByRole('button', { name: 'Continue Shopping' }).click();
         
    
    
        }
    
        console.table(products);

        return products;
    }




    // Accounts have different saved addresses, so check what every address must have rather than fixed values
    async validatedataonCheckoutPage(data:string[])
    {
        const addressText = data.join(' ');

    expect(addressText).toContain('Sameer Shaik');
    expect(addressText).toContain('India');
    expect(addressText).toMatch(/\d{6,}/);

    }



}