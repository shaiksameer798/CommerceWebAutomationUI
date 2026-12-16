
import { Page, expect } from '@playwright/test';
export default class Login {
    constructor(private page: Page) {




    }


      private async isSiteOverloaded(): Promise<boolean> {
        return this.page.getByRole('heading', { name: /heavy load/i }).isVisible();
      }

      // Tests start with a saved session; log in through the UI only if it is missing or was ended by a logout
      async ensureLoggedIn(username:string,password:string){
        await this.page.goto('/', { waitUntil: 'domcontentloaded' });
        if (!(await this.isSiteOverloaded()) && await this.page.getByText('Logged in as').isVisible()) return;
        await this.LoginUser(username, password);
      }

      private async attemptLogin(username:string,password:string): Promise<boolean> {
        await this.page.goto('/', { waitUntil: 'domcontentloaded' });
        if (await this.isSiteOverloaded()) return false;

        await this.page.getByRole('link', { name: 'Signup / Login' }).click();
        await this.page.waitForLoadState('domcontentloaded');
        if (await this.isSiteOverloaded()) return false;

        await expect(this.page).toHaveURL(/\/login/);
        await expect(this.page.getByText('Login to your account')).toBeVisible();

        await this.page.locator('input[data-qa="login-email"]').fill(username);
        await this.page.locator('input[data-qa="login-password"]').fill(password);
        await this.page.getByRole('button', { name: 'Login' }).click();
        await this.page.waitForLoadState('domcontentloaded');

        return !(await this.isSiteOverloaded());
      }

      // The site sometimes serves a "heavy load (queue full)" page or hangs a page at any step; restart the login flow after a pause
      async LoginUser(username:string,password:string){

        const maxAttempts = 5;
        let lastError: unknown;
        for (let attempt = 1; attempt <= maxAttempts; attempt++) {
            try {
                if (await this.attemptLogin(username, password)) return;
                lastError = new Error(`Site still under heavy load after ${maxAttempts} attempts`);
            } catch (error) {
                lastError = error;
            }

            if (attempt === maxAttempts) {
                throw lastError;
            }
            console.log(`Login did not complete, restarting login (attempt ${attempt}/${maxAttempts})`);
            await this.page.waitForTimeout(5000 * attempt);
        }
      }

}