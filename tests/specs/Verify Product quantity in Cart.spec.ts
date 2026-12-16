import { test } from '../fixtures/fixtres';

test('Verify Product quantity in Cart', { tag: ['@cart', '@sanity', '@regression'] }, async ({ login,searchProductPage,verifyProductQuantityInCartPage,removeProductFromCart }) => {
  await removeProductFromCart.clearCart();

  await searchProductPage.navigateproductpage();

  await verifyProductQuantityInCartPage.verifyProductQuantityInCart();
  
     
});
