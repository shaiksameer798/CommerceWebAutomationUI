import { test } from '../fixtures/fixtres';

test('Add brand products to cart', { tag: ['@regression'] }, async ({ page ,login, verifyBrandSidebarAndBrandNavigation ,reuse}) => {



    await reuse.navigateproductpage();


   await verifyBrandSidebarAndBrandNavigation.addBrandProductToCart();

    

});