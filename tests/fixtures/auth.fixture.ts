import { test as base, expect } from '@playwright/test';
import Login from '../pages/login';
import removeproduct from '../pages/Remove Products From Cart';
import fs from 'node:fs';
import path from 'node:path';

type WorkerFixtures = {
  workerStorageState: string;
};

function accounts() {
  return [1, 2, 3].map(n => ({
    email: process.env[`USER${n}_EMAIL`]!,
    password: process.env[`USER${n}_PASSWORD`]!
  }));
}

// One account per parallel worker, so tests running at the same time never share a cart
export function accountFor(parallelIndex: number) {
  const account = accounts()[parallelIndex];
  if (!account?.email || !account?.password) {
    throw new Error(`Account missing for worker ${parallelIndex}. Set USER${parallelIndex + 1}_EMAIL and USER${parallelIndex + 1}_PASSWORD.`);
  }
  return account;
}

export const test = base.extend<{}, WorkerFixtures>({

  storageState: ({ workerStorageState }, use) =>
    use(workerStorageState),

  workerStorageState: [
    async ({ browser }, use, workerInfo) => {

      const id = workerInfo.parallelIndex;
      const account = accountFor(id);

      // Kept outside test-results (Playwright's output folder); global setup clears it at the start of every run
      const authFile = path.join(
        process.cwd(),
        `playwright/.auth/${id}.json`
      );

      if (fs.existsSync(authFile)) {
        await use(authFile);
        return;
      }

      fs.mkdirSync(path.dirname(authFile), {
        recursive: true
      });

      // browser.newPage() does not inherit the project's baseURL, which the page objects rely on
      const page = await browser.newPage({
        storageState: undefined,
        baseURL: workerInfo.project.use.baseURL
      });

      try {
        const login = new Login(page);

        await login.LoginUser(
          account.email,
          account.password
        );

        // Verify authentication before saving
        await expect(
          page.getByText('Logged in as'),
          `Login failed for USER${id + 1}. Check USER${id + 1}_EMAIL and USER${id + 1}_PASSWORD in .env (or the GitHub secrets).`
        ).toBeVisible();

        // Leftover items from earlier runs must not affect this account's tests
        await new removeproduct(page).clearCart();

        await page.context().storageState({
          path: authFile
        });
      } finally {
        await page.close();
      }

      await use(authFile);
    },
    { scope: 'worker', timeout: 180000 }
  ]
});

export { expect };