import { test } from '../fixtures/fixtres';

test('Add brand products to cart', async ({ page ,login, verifyBrandSidebarAndBrandNavigation ,reuse}) => {



    await reuse.navigateproductpage();


   await verifyBrandSidebarAndBrandNavigation.addBrandProductToCart();

    

});