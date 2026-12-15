import { test } from '../fixtures/fixtres';
import Logger from '../utils/Logger';


test('View Category Products', async ({ page, viewCategoryProducts }) => {

      test.setTimeout(90000);
  await page.route(
    /(?:googlesyndication\.com|doubleclick\.net|googleadservices\.com|adtrafficquality\.google|\/pagead\/)/i,
    route => route.abort(),
  );
  await page.goto('https://automationexercise.com', { waitUntil: 'domcontentloaded' });
  await viewCategoryProducts.addCategoryProduct();
  await viewCategoryProducts.validateCategories();

});
