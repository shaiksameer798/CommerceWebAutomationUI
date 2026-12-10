import { test } from '../fixtures/fixtres';




test('Add product to cart', async ({login, searchProductPage,addProductsInCartPage,reuse })=>

{
    await reuse.navigateproductpage();
    await addProductsInCartPage.addProductToCart();

    

});