import { test } from '../fixtures/fixtres';



test('Search Product', { tag: ['@sanity', '@regression'] }, async ({ login,searchProductPage }) => {


     await searchProductPage.navigateproductpage();
     await searchProductPage.searchProduct('t-shirt');
});