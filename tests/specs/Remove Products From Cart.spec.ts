import { test } from '../fixtures/fixtres';



test('Remove products from cart', { tag: ['@cart', '@sanity', '@regression'] }, async ({ login,reuse,removeProductFromCart }) => {
    

    // await reuse.navigateproductpage();
    // await reuse.addProductToCart();

    // await reuse.removecart('Blue Top');
    // await reuse.removecartusingrows('Fancy Green Top');

    // await reuse.removecallproducts();

    test.setTimeout(120000);
    await removeProductFromCart.RemoveProductFromCart();

});