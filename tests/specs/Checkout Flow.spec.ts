

import { test } from '../fixtures/fixtres';


test(" Checkout Flow", async({login, checkoutFlow,reuse})=>
{


    // test.setTimeout(60000);
    await checkoutFlow.OrderCommentValidation();
    await checkoutFlow.PlaceOrderValidation();
    await checkoutFlow.formValidation();
    await checkoutFlow.OrderConfirmationValidation();
    await checkoutFlow.InvoiceDownloadValidation();
    




});