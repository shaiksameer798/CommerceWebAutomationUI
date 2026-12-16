import { test as base, expect } from '@playwright/test';
import Login from '../pages/login';
import fs from 'node:fs';
import path from 'node:path';

type WorkerFixtures = {
  workerStorageState: string;
};

const accounts = [
  {
    email: process.env.USER1_EMAIL!,
    password: process.env.USER1_PASSWORD!
  },
  {
    email: process.env.USER2_EMAIL!,
    password: process.env.USER2_PASSWORD!
  },
  {
    email: process.env.USER3_EMAIL!,
    password: process.env.USER3_PASSWORD!
  }
];

export const test = base.extend<{}, WorkerFixtures>({

  storageState: ({ workerStorageState }, use) =>
    use(workerStorageState),

  workerStorageState: [
    async ({ browser }, use, workerInfo) => {

      const id = workerInfo.parallelIndex;
      const account = accounts[id];

      if (!account?.email || !account?.password) {
        throw new Error(`Account missing for worker ${id}`);
      }

      const authFile = path.join(
        workerInfo.project.outputDir,
        `.auth/${id}.json`
      );

      if (fs.existsSync(authFile)) {
        await use(authFile);
        return;
      }

      fs.mkdirSync(path.dirname(authFile), {
        recursive: true
      });

      const page = await browser.newPage({
        storageState: undefined
      });

      try {
        const login = new Login(page);

        await login.LoginUser(
          account.email,
          account.password
        );

        // Verify authentication before saving
        await expect(
          page.getByText('Logged in as')
        ).toBeVisible();

        await page.context().storageState({
          path: authFile
        });
      } finally {
        await page.close();
      }

      await use(authFile);
    },
    { scope: 'worker' }
  ]
});

export { expect };