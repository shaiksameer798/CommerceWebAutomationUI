
import { test, expect,Page, Locator } from '@playwright/test';


import Logger from '../utils/Logger';
export default class ViewCategoryProducts {


    private categoryNames: string[] = [];


 constructor(private page: Page) {}


      
  
    async addCategoryProduct() {
        
    let headingcategory=this.page.getByText('Category');
    await expect(headingcategory).toBeVisible();
    Logger.info('Category heading is visible');
    let products:Locator= this.page.locator('a[data-parent="#accordian"]');
    const count = await products.count();
      for(let i=0;i<count;i++)
        {
              await expect(products.nth(i)).toBeVisible();
              const productText = (await products.nth(i).innerText()).trim();
              this.categoryNames.push(productText);
        }
    }

      // The site sometimes serves an error/overload page at the right URL; reload instead of waiting out the test timeout
      private async ensurePageLoaded(title: Locator, href: string) {
        const maxAttempts = 4;
        for (let attempt = 1; attempt <= maxAttempts; attempt++) {
            if (await title.waitFor({ state: 'visible', timeout: 10000 }).then(() => true, () => false)) return;

            if (attempt === maxAttempts) {
                throw new Error(`Page ${href} did not load its content after ${maxAttempts} attempts`);
            }
            Logger.info(`Page ${href} did not load, reloading (attempt ${attempt}/${maxAttempts})`);
            await this.page.waitForTimeout(3000 * attempt);
            await this.page.goto(href, { waitUntil: 'domcontentloaded' });
        }
      }

      async validateCategories() {
        for (const s of this.categoryNames) {
             Logger.info(`Validating category: ${s}`);
             let lowerCase=s.charAt(0)+s.slice(1).toLowerCase();

             await this.page.locator(`a[data-parent="#accordian"][href='#${lowerCase}']`).click();
            let subcategories: Locator = this.page.locator(`div[id="${lowerCase}"] li a`);
            const subcategoryCount = await subcategories.count();
            for (let j = 0; j < subcategoryCount; j++) {
                     let hrefs=await subcategories.nth(j).getAttribute('href');
                     Logger.info(`Subcategory href: ${hrefs}`);
                     const subcategoryName = (await subcategories.nth(j).innerText()).trim();
                     Logger.info(`Subcategory name: ${subcategoryName}`);
                    await subcategories.nth(j).click();
                   expect(hrefs).not.toBeNull();
                   await expect(this.page).toHaveURL(new RegExp(`${hrefs!.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`));           
                  let title=this.page.locator('.title.text-center');
                  await this.ensurePageLoaded(title, hrefs!);
                  Logger.info(`Page title: ${await title.innerText()}`);
                const expectedTitle = `${s} - ${subcategoryName} PRODUCTS`;
                 await expect(title).toHaveText(expectedTitle, { ignoreCase: true });
       const products = this.page.locator('.single-products > .productinfo.text-center');

        const count = await products.count();

       expect(count).toBeGreaterThan(0);
       Logger.info(`Total products displayed: ${count}`);

    for (const product of await products.all()) {

      const name = product.locator('p');
      const price = product.locator('h2');
    


         await expect(name).not.toBeEmpty();
        Logger.info(`Product name validated: ${await name.innerText()}`);

        await expect(price).toContainText('Rs.');
        Logger.info(`Product price validated: ${await price.innerText()}`);

         const image = product.locator('img');
   await expect(image).toBeVisible();

await expect.poll(
  async () => {
    return await image.evaluate((img: HTMLImageElement) => {
      if (!img.complete) return false;
      if (img.naturalWidth > 0 && img.naturalHeight > 0) return true;
      // The overloaded site answers some images with 503; request a failed one again
      img.src = img.src;
      return false;
    });
  },
  {
    message: 'Waiting for product image to load successfully',
    timeout: 15000,
    intervals: [500, 1000, 2000]
  }
).toBe(true);
     

Logger.info('Product image loaded successfully');
       

     

         Logger.info("Product image loaded successfully");

       Logger.info("Product validation completed successfully");
      }

      Logger.info(`All ${count} products validated successfully`);
   // NEW: Validate first product category
        const firstProduct = this.page.locator(
          '.features_items .product-image-wrapper'
        ).first();

        const productName = await firstProduct
          .locator('.productinfo p')
          .first()
          .innerText();

        Logger.info(
          `Validating category for product: ${productName}`
        );

        const viewProduct = firstProduct.locator(
          'a[href*="/product_details/"]'
        ).first();

        await expect(viewProduct).toBeVisible();

        await viewProduct.click();

        await expect(this.page).toHaveURL(
          /\/product_details\/\d+/
        );
        await this.ensurePageLoaded(this.page.locator('.product-information'), this.page.url());

        // Read actual category from product details
        const actualCategoryText = await this.page
          .locator('.product-information p')
          .first()
          .innerText();

        const actualCategory = actualCategoryText
          .replace(/^Category:\s*/i, '')
          .toLowerCase()
          .replace(/\s+/g, ' ')
          .trim();

        const expectedCategory = `${s} > ${subcategoryName}`
          .toLowerCase()
          .replace(/\s+/g, ' ').trim();

        // Ads can inject extra text into the label (e.g. "T-Shirt Designs"), so check it starts with the expected category
        expect(actualCategory.startsWith(expectedCategory)).toBeTruthy();

        Logger.info(`Product category validated: ${actualCategoryText}` );

        // Return to category page
        await this.page.goBack();


     Logger.info(`Returned to category page: ${subcategoryName}`);
 


               Logger.info(`Validated page title: ${expectedTitle}`);
                     const parent = this.page.locator(
        `a[data-parent="#accordian"][href="#${lowerCase}"]`
                );

       const panel = this.page.locator(`div[id="${lowerCase}"]`);

    if (!(await panel.isVisible())) {
        await parent.click();
    }

                      }
  
                }
        }

        async getCategoryNames() {

        }
}