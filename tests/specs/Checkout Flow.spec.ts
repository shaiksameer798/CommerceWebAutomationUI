

import { test } from '../fixtures/fixtres';


test("Checkout Flow", { tag: ['@sanity', '@regression'] }, async({login, checkoutFlow,reuse,removeProductFromCart,testData})=>
{


    test.setTimeout(120000);
    await removeProductFromCart.clearCart();
    testData.products = await reuse.validateMultipleProducts();
    await checkoutFlow.proceedToCheckout();
    await checkoutFlow.OrderCommentValidation();
    await checkoutFlow.PlaceOrderValidation();
    await checkoutFlow.formValidation();
    await checkoutFlow.OrderConfirmationValidation();
    await checkoutFlow.InvoiceDownloadValidation();
    




});