
import { expect } from '../fixtures/auth.fixture';
import { test } from '../fixtures/fixtres';



test('Add review on product', { tag: ['@regression'] }, async ({login, addReviewOnProduct }) => {


    await addReviewOnProduct.addReview('This is a test review');

    
});