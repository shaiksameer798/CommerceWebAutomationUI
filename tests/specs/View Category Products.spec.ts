import { test } from '../fixtures/fixtres';
import Logger from '../utils/Logger';


test('View Category Products', async ({ login, viewCategoryProducts }) => {

      test.setTimeout(90000);
  await viewCategoryProducts.addCategoryProduct();
  await viewCategoryProducts.validateCategories();

});
