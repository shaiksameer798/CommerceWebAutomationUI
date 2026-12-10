import { test } from '../fixtures/fixtres';


test.beforeEach(async ({ page }) => {
  await page.route(/googlesyndication|doubleclick|googleads|adservice/, r => r.abort());
});

test('Validate multiple products', async ({ login,reuse,multipleProductValidation,removeProductFromCart }) => {


    test.setTimeout(60000);
    // await reuse.navigateproductpage();


    // await reuse.validateMultipleProducts();


    await multipleProductValidation.multipleProductsValidation(await reuse.validateMultipleProducts());

    await removeProductFromCart.RemoveProductFromCart();
});