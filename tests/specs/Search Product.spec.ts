import { test } from '../fixtures/fixtres';



test('Search Product', async ({ login,searchProductPage }) => {


     await searchProductPage.navigateproductpage();
     await searchProductPage.searchProduct('t-shirt');
});