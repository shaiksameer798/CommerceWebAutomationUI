import { test } from '../fixtures/fixtres';

test('products are displayed', { tag: ['@smoke', '@regression'] }, async ({ login, productPage }) => {
    await productPage.allproducts();


    // You can add assertions here to check if products are displayed



});