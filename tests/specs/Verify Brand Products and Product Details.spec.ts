import { test } from '../fixtures/fixtres';

test("Verify Brand Products and Product Details", { tag: ['@regression'] }, async ({ login, reuse, verifyBrandProductsAndProductDetails }) => {
  await reuse.navigateproductpage();
  await verifyBrandProductsAndProductDetails.selectproducts('H&M');
  await verifyBrandProductsAndProductDetails.productDetails();
});
