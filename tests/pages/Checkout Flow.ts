import { Page, expect, test } from '@playwright/test';
import Logger from '../utils/Logger';

import fs from 'node:fs';
import path from 'node:path';

import { reuse } from '../utils/reuse';
import { Product, TestData } from '../utils/Product';
import { expectProductCategory } from '../utils/productAssertions';
import product from './product';

export default class CheckoutFlow {
  
  

    constructor(private page: Page, private reuse: reuse , private testData: TestData) {

      
    }




    async proceedToCheckout() {


            await this.page.getByRole('link', { name: ' Cart' }).click();

              await expect(this.page).toHaveURL(/\/view_cart/);
  const checkout = this.page.locator('a.check_out');
        
        await expect(checkout).toBeVisible();
        await expect(checkout).toBeEnabled();
  this.page.on('console', msg => {
  if (msg.type() === 'error') {
    Logger.error(`Browser error: ${msg.text()}`);
  }
});

this.page.on('pageerror', error => {
  Logger.error(`JavaScript error: ${error.message}`);
});

await checkout.click();

Logger.info(`Current URL: ${this.page.url()}`);

await expect(this.page).toHaveURL(/\/checkout$/, {
  timeout: 10000
});

          Logger.info("Navigated to checkout page");


         const DeliveryAddress = this.page.locator('ul[id="address_delivery"]');

         let delivery:string[] = (await DeliveryAddress.allTextContents()).map(text => text.replace(/\s+/g, ' ').trim());

         Logger.info(`Delivery address: ${delivery.join(' ')}`);

         await this.reuse.validatedataonCheckoutPage(delivery);
            await expect(DeliveryAddress).toBeVisible();
            Logger.info("Delivery address is visible");
            const BillingAddress = await this.page.locator('ul[id="address_invoice"]');


            await expect(BillingAddress).toBeVisible();

  let bills:string[] = (await BillingAddress.allTextContents()).map(text => text.replace(/\s+/g, ' ').trim());
               
         Logger.info(`Billing address: ${bills.join(' ')}`);

      await this.reuse.validatedataonCheckoutPage(bills);

      // Each account has its own saved address, so check delivery and billing agree instead of one fixed address
      const withoutHeading = (lines: string[]) => lines.join(' ').replace(/^Your (delivery|billing) address\s*\.?\s*/i, '').trim();
      expect(withoutHeading(delivery)).toBe(withoutHeading(bills));
            Logger.info("Billing address is visible");


            await expect(this.page.getByRole('heading',{name: 'Review Your Order'})).toBeVisible();
            Logger.info("Review Your Order heading is visible");



              await expect(this.page.getByRole('heading', { name: 'Review Your Order' })).toBeVisible();
              Logger.info("Review Your  Order heading is visible");


    }

    async multipleProductsValidationCheckout(expectedProducts: Product[])
         {
    
      
        const rows=this.page.locator("tr[id*='product-']");
        await expect(rows).toHaveCount(expectedProducts.length);
    
        let sum:number = 0;
           for(let i=0;i<expectedProducts.length;i++)
           {
    
            const row = rows.nth(i);
    
          await  expect( row.locator(".cart_description h4")).toHaveText(expectedProducts[i].name)
    await expectProductCategory(row.locator('.cart_description p'), expectedProducts[i].category);
    
            let price = await row.locator(".cart_price p").textContent();
            let rs = price?.replace('Rs.', '').trim();
            let quantity = await row.locator(".cart_quantity button").textContent();
        
          expect(rs).toBe(expectedProducts[i].price.toString());
             expect(quantity).toBe(expectedProducts[i].quantity.toString());
    

            Logger.info(`Validated product: ${expectedProducts[i].name}`);
            Logger.info(`Validated product price: ${expectedProducts[i].price} and quantity: ${expectedProducts[i].quantity}`);
            Logger.info(`Validated product category: ${expectedProducts[i].category}`);
    


            Logger.info(`Validated product total: ${parseInt(rs || '0') * parseInt(quantity || '0')}`);
            sum += parseInt(rs || '0') * parseInt(quantity || '0');

            Logger.info(`Current sum: ${sum}`);
           }

           Logger.info(`Total sum of all products: ${sum}`);


           // The total row is the only one without a product id
           let total = await this.page.locator("#cart_info tbody tr:not([id]) .cart_total_price").textContent();
          let totalAmount = total?.replace('Rs.', '').trim();
          expect(totalAmount).toBe(sum.toString());
           Logger.info(`Total amount displayed on checkout page: ${totalAmount}`);
              
         }


         async OrderCommentValidation()
         {



            let commentbox= this.page.locator("textarea[name='message']");
            await expect(commentbox).toBeVisible();
            await expect(commentbox).toBeEditable();
            Logger.info("Order comment box is visible");

            await commentbox.fill("This is a test order comment");
            Logger.info("Order comment has been filled");

         }

         async PlaceOrderValidation()
         {
            let placeOrderButton = this.page.getByRole('link', { name: 'Place Order' })

              await expect(placeOrderButton).toBeVisible();
              await expect(placeOrderButton).toBeEnabled();
              Logger.info("Place Order button is visible");
              Logger.info("Place Order button is enabled");
              await placeOrderButton.click();
              Logger.info("Place Order button has been clicked");

              await expect(this.page).toHaveURL(/\/payment$/,{timeout: 60000})



               await expect(this.page.getByRole('heading', { name: 'Payment' })).toBeVisible();
               Logger.info("Payment page is visible");

         }

         async formValidation()
         {
            let form = this.page.locator(".payment-information");
            await expect(form).toBeVisible();
            Logger.info("Payment form is visible for validation");


            await this.page.locator("input[name='name_on_card']").fill("Test User");
            Logger.info("Name on Card has been filled");
            await this.page.locator("input[name='card_number']").fill("4111111111111111");
            Logger.info("Card Number has been filled");
            await this.page.locator("input[name='cvc']").fill("123");
            Logger.info("CVC has been filled");
            await this.page.locator("input[name='expiry_month']").fill("12");
            Logger.info("Expiration Month has been filled");
            await this.page.locator("input[name='expiry_year']").fill("2025");
            Logger.info("Expiration Year has been filled");
           
            await this.page.getByRole('button', { name: 'Pay and Confirm Order' }).click();
            Logger.info("Pay and Confirm Order button has been clicked");

         }


         async OrderConfirmationValidation()
         {
          await expect(this.page).toHaveURL(/\/payment_done\//, {timeout: 60000});

                        Logger.info("Order Confirmation page is visible");
            await expect(this.page.getByRole('heading', { name:'Order Placed!' })).toBeVisible();

            Logger.info("Order Placed heading is visible");
await expect(
  this.page.getByText('Congratulations! Your order has been confirmed!',{ exact: true })).toBeVisible();
            Logger.info("Order confirmation message is visible");

            

         }

         async InvoiceDownloadValidation() {

    const downloadPromise = this.page.waitForEvent('download');

    await this.page.getByRole('link', {name: 'Download Invoice'}).click();

    Logger.info("Download Invoice link has been clicked");

    const download = await downloadPromise;
     expect(download.suggestedFilename()).toMatch(/invoice/i);
      Logger.info("Invoice download has been validated");
      const failure = await download.failure();
expect(failure).toBeNull();
Logger.info("Invoice download failure has been validated");

    // Each test gets its own output folder, so parallel tests never share the invoice file
    const filePath = test.info().outputPath(download.suggestedFilename());

    // Save downloaded invoice
    await download.saveAs(filePath);

    // Validate file exists
    expect(fs.existsSync(filePath)).toBeTruthy();

    // Validate file is not empty
    const stats = fs.statSync(filePath);
    expect(stats.size).toBeGreaterThan(0);

    Logger.info("Invoice file exists and is not empty");
const fileContent = fs.readFileSync(filePath, 'utf-8');

Logger.info(`Invoice Content: ${fileContent}`);

expect(fileContent).toContain('Sameer Shaik');
expect(fileContent).toContain('4000');

}

         












    }