# Test Suites (Smoke, Sanity, Regression)

Smoke      = quickest check that the app works at all (3 tests)
Sanity     = main shopping flow check (5 tests)
Regression = all tests (16 tests)

YES = the test runs in that suite

```
 No | Test name                       | Smoke | Sanity | Regression | Why
----|---------------------------------|-------|--------|------------|-------------------------------------------
  1 | Verify Test Cases page          |  YES  |   -    |    YES     | Logs in and loads a page. Fast.
  2 | Products are displayed          |  YES  |   -    |    YES     | Products and product details page load.
  3 | Search Product                  |   -   |  YES   |    YES     | Core browsing feature.
  4 | Add product to cart             |  YES  |  YES   |    YES     | Core cart action.
  5 | Verify Product quantity in Cart |   -   |  YES   |    YES     | Checks quantity, price and total.
  6 | Remove products from cart       |   -   |  YES   |    YES     | Core cart action.
  7 | Checkout Flow                   |   -   |  YES   |    YES     | Order, payment and invoice.
  8 | Validate multiple products      |   -   |   -    |    YES     | Long end-to-end flow (about 37 seconds).
  9 | View Category Products          |   -   |   -    |    YES     | Slowest test (about 40 seconds).
 10 | Contact Us form and logout      |   -   |   -    |    YES     | Lower-priority feature.
 11 | Verify Brand Products           |   -   |   -    |    YES     | Brand pages and product cards.
 12 | Add brand products to cart      |   -   |   -    |    YES     | Brand sidebar and navigation.
 13 | Category without annotations    |   -   |   -    |    YES     | Checks the category assertion helper.
 14 | Category with Google annotation |   -   |   -    |    YES     | Checks ad text is ignored.
 15 | Incorrect category is rejected  |   -   |   -    |    YES     | Checks wrong text still fails.
 16 | Add review on product           |   -   |   -    |    YES     | Product review submission.
----|---------------------------------|-------|--------|------------|-------------------------------------------
    | TOTAL TESTS                     |   3   |   5    |    16      |
```

## Spec file for each test

```
 No | Test name                       | Spec file
----|---------------------------------|---------------------------------------------
  1 | Verify Test Cases page          | tests/specs/login.spec.ts
  2 | Products are displayed          | tests/specs/productsdisplayed.spec.ts
  3 | Search Product                  | tests/specs/Search Product.spec.ts
  4 | Add product to cart             | tests/specs/Add Products in Cart.spec.ts
  5 | Verify Product quantity in Cart | tests/specs/Verify Product quantity in Cart.spec.ts
  6 | Remove products from cart       | tests/specs/Remove Products From Cart.spec.ts
  7 | Checkout Flow                   | tests/specs/Checkout Flow.spec.ts
  8 | Validate multiple products      | tests/specs/Multiple Product Validation.spec.ts
  9 | View Category Products          | tests/specs/View Category Products.spec.ts
 10 | Contact Us form and logout      | tests/specs/contactus.spec.ts
 11 | Verify Brand Products           | tests/specs/Verify Brand Products and Product Details.spec.ts
 12 | Add brand products to cart      | tests/specs/Verify Brand Sidebar and Brand Navigation.spec.ts
 13 | Category without annotations    | tests/specs/Product Category Validation.spec.ts
 14 | Category with Google annotation | tests/specs/Product Category Validation.spec.ts
 15 | Incorrect category is rejected  | tests/specs/Product Category Validation.spec.ts
 16 | Add review on product           | tests/specs/Add review on product.spec.ts
```

## How to run a suite

```
Suite       | Command
------------|---------------------------
Smoke       | npm run test:smoke
Sanity      | npm run test:sanity
Regression  | npm run test:regression
```

On GitHub: open the Actions tab, click "Run workflow", choose the suite.
Every push runs Regression.
