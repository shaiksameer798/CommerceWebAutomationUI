import { test } from '../fixtures/fixtres';

test('Verify Product quantity in Cart', async ({ login,searchProductPage,verifyProductQuantityInCartPage }) => {
  // Test implementation goes here


  await searchProductPage.navigateproductpage();

  await verifyProductQuantityInCartPage.verifyProductQuantityInCart();
  
     
});
