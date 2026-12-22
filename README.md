# Commerce Web Automation UI

UI test automation for [Automation Exercise](https://automationexercise.com), built with [Playwright](https://playwright.dev) and TypeScript using the Page Object Model.

## What is covered

- Login and logout
- Product listing, search, categories and brands
- Cart: add, remove, quantity and totals
- Checkout: address, order, payment and invoice download
- Contact Us form

## Prerequisites

- Node.js (LTS) and npm
- Three test accounts on Automation Exercise, one for each parallel worker, so tests never share a cart
  - The checkout tests expect each account to have the name `Sameer Shaik`, the country `India`, and a number of at least six digits in its address (for example the mobile number)

## Setup

```bash
git clone https://github.com/shaiksameer798/CommerceWebAutomationUI.git
cd CommerceWebAutomationUI
npm ci
npx playwright install --with-deps chromium
cp .env.example .env
```

Then add your account details to `.env`:

| Variable | Description |
|---|---|
| `BASE_URL` | Site under test (default `https://automationexercise.com`) |
| `USER1_EMAIL`, `USER1_PASSWORD` | Account for worker 1 |
| `USER2_EMAIL`, `USER2_PASSWORD` | Account for worker 2 |
| `USER3_EMAIL`, `USER3_PASSWORD` | Account for worker 3 |

Do not commit `.env`.

## Running tests

| Command | What it runs |
|---|---|
| `npm test` | All tests |
| `npm run test:smoke` | Smoke suite (`@smoke`) |
| `npm run test:sanity` | Sanity suite (`@sanity`) |
| `npm run test:regression` | Regression suite (`@regression`) |
| `npm run test:cart` | Cart tests (`@cart`) |
| `npm run test:headed` | All tests with a visible browser |
| `npm run test:ui` | Playwright UI mode |
| `npm run test:ci` | All tests in CI mode (headless, 2 retries) |

Run a single spec:

```bash
npx playwright test "tests/specs/Checkout Flow.spec.ts"
```

The browser is visible by default and headless when `CI` is set. See [TEST_SUITES.md](TEST_SUITES.md) for the tests in each suite.

## Reports

Playwright HTML report:

```bash
npm run report
```

Allure report (needs Java):

```bash
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report
```

Screenshots, videos and traces of failed tests are saved in `test-results/`.

## Project structure

```
tests/
  specs/      test files
  pages/      page objects
  fixtures/   login session and page object fixtures
  utils/      shared helpers and logger
  data/       test data
playwright.config.ts
```

## Continuous integration

The [GitHub Actions workflow](.github/workflows/playwright.yml) runs the regression suite on every push and pull request to `main` or `master`. To run another suite, open the **Actions** tab, select **Playwright Tests**, click **Run workflow** and choose the suite.

Add `USER1_EMAIL` to `USER3_PASSWORD` as repository secrets before running it.

## Known limitations

- The site under test is a public practice site and sometimes shows "This website is under heavy load (queue full)". Some steps reload the page, but a test can still fail or need a retry.
- Google ad hosts are blocked in `playwright.config.ts`, because injected ads change page text and cover buttons.
