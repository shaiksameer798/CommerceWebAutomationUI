import { test } from '../fixtures/fixtres';
import Logger from '../utils/Logger';


test('View Category Products', { tag: ['@regression'] }, async ({ login, viewCategoryProducts }) => {

      test.setTimeout(300000);
  await viewCategoryProducts.addCategoryProduct();
  await viewCategoryProducts.validateCategories();

});
