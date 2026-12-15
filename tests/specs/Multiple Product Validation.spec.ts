import { test } from '../fixtures/fixtres';
import Logger from '../utils/Logger';




test.setTimeout(120000);

test('Validate multiple products', async ({ login,reuse,multipleProductValidation,removeProductFromCart,testData,checkoutFlow }) => {



    // await reuse.navigateproductpage();


    // await reuse.validateMultipleProducts();


    await reuse.removecallproducts();
    await reuse.navigateproductpage();
    testData.products = await reuse.validateMultipleProducts();

    await multipleProductValidation.multipleProductsValidation(testData.products);

    console.table(testData.products);
     await checkoutFlow.proceedToCheckout();

     await checkoutFlow.multipleProductsValidationCheckout(testData.products);

Logger.info("Multiple products validation completed");

  
    await checkoutFlow.OrderCommentValidation();
    await checkoutFlow.PlaceOrderValidation();
    await checkoutFlow.formValidation();
    await checkoutFlow.OrderConfirmationValidation();
    await checkoutFlow.InvoiceDownloadValidation();


    // await removeProductFromCart.RemoveProductFromCart();



});
