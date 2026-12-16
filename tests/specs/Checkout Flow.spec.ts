

import { test } from '../fixtures/fixtres';


test("Checkout Flow", { tag: ['@cart', '@sanity', '@regression'] }, async({login, checkoutFlow,reuse,removeProductFromCart,testData})=>
{


    test.setTimeout(120000);
    testData.products = await removeProductFromCart.fillCartFresh(reuse);
    await checkoutFlow.proceedToCheckout();
    await checkoutFlow.OrderCommentValidation();
    await checkoutFlow.PlaceOrderValidation();
    await checkoutFlow.formValidation();
    await checkoutFlow.OrderConfirmationValidation();
    await checkoutFlow.InvoiceDownloadValidation();
    




});