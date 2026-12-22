import { test } from '../fixtures/fixtres';

test("Verify Brand Products and Product Details", { tag: ['@regression'] }, async ({ login, reuse, verifyBrandProductsAndProductDetails }) => {
  await reuse.navigateproductpage();
  await verifyBrandProductsAndProductDetails.selectproducts('Polo');
  await verifyBrandProductsAndProductDetails.validateBrandProductCards();

  await verifyBrandProductsAndProductDetails.selectproducts('Babyhug');
  await verifyBrandProductsAndProductDetails.validateBrandProductCards();
});
