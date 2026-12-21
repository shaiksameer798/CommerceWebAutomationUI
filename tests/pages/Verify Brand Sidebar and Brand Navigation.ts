import { test } from '../fixtures/fixtres';

import { Page, expect,Locator } from '@playwright/test';

export default class CartBrandProducts {


  constructor(private page:Page) {

  }

  async addBrandProductToCart() {
   


console.log('Before heading');

 await expect(
    this.page.getByRole('heading', { name: 'Brands' })
  ).toBeVisible();

console.log('Heading verified');

const branditems = this.page.locator('.brands-name li a');


await expect(branditems).not.toHaveCount(0); 
console.log('Brand count:', await branditems.count());

const sd = await branditems.allTextContents();

console.log('Brand names:', sd);
    
for (let i = 0; i < await branditems.count(); i++) {
const brand = branditems.nth(i);
const name = (await brand.textContent())?.trim();
  const href = await brand.getAttribute('href');

   expect(href).toBeTruthy();
   console.log(`Brand: ${name}, Href: ${href}`);

   expect(name).toBeTruthy();


 expect(href).toMatch(/^\/brand_products\/.+$/);
 
  }

 await expect(branditems.first()).toBeVisible();

  await expect(branditems.first()).toBeEnabled();

  let selectedbranname=(await branditems.nth(5).textContent())?.trim() ?? "";



  const brandName = selectedbranname.replace(/^\(\d+\)\s*/, "").trim();

console.log(brandName);

   await branditems.nth(5).click();
const brandLink = this.page.locator('.brands-name li a').nth(5);

const href = await brandLink.getAttribute('href');

expect(href).toBeTruthy();
   const actualURL = new URL(this.page.url());

expect(decodeURIComponent(actualURL.pathname))
  .toBe(decodeURIComponent(href!));


await expect(this.page.getByRole('heading', {name: `Brand - ${brandName} Products`, exact: true})).toBeVisible();
   await this.page.pause();

await expect(this.page.locator('.brands_products'),'Brands sidebar should remain visible after brand navigation').toBeVisible();

await expect(this.page.locator('.brands_products h2')).toHaveText('Brands');


   


}

}