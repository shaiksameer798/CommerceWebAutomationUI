# Test Suite Reference

Which tests belong to the smoke, sanity and regression suites. The tags are set in each spec file with `{ tag: [...] }`.

| # | Test (spec) | Smoke | Sanity | Regression | Why |
|---|---|:-:|:-:|:-:|---|
| 1 | Verify Test Cases page (`login.spec.ts`) | ✅ | | ✅ | It logs in and loads a page, and it's fast. |
| 2 | products are displayed (`productsdisplayed.spec.ts`) | ✅ | | ✅ | Products load and the product details page opens. |
| 3 | Search Product (`Search Product.spec.ts`) | | ✅ | ✅ | Core browsing feature. |
| 4 | Add product to cart (`Add Products in Cart.spec.ts`) | ✅ | ✅ | ✅ | Core cart action. |
| 5 | Verify Product quantity in Cart (`Verify Product quantity in Cart.spec.ts`) | | ✅ | ✅ | Checks quantity, price and total. |
| 6 | Remove products from cart (`Remove Products From Cart.spec.ts`) | | ✅ | ✅ | Core cart action. |
| 7 | Checkout Flow (`Checkout Flow.spec.ts`) | | ✅ | ✅ | Order, payment and invoice. |
| 8 | Validate multiple products (`Multiple Product Validation.spec.ts`) | | | ✅ | Long end-to-end flow (about 37s). |
| 9 | View Category Products (`View Category Products.spec.ts`) | | | ✅ | Slowest test (about 40s) and checks every category. |
| 10 | Contact Us form and logout (`contactus.spec.ts`) | | | ✅ | Lower-priority feature. |

## Running a suite

| Suite | Tests | Local command |
|---|:-:|---|
| Smoke | 3 | `npm run test:smoke` |
| Sanity | 5 | `npm run test:sanity` |
| Regression | 10 | `npm run test:regression` |

On GitHub Actions, open the **Actions** tab, select **Run workflow** and choose the suite. Pushes and pull requests run `regression`.
