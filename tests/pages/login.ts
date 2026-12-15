
import { Page, expect } from '@playwright/test';
export default class Login {
    constructor(private page: Page) {




    }


      private async isSiteOverloaded(): Promise<boolean> {
        return this.page.getByRole('heading', { name: /heavy load/i }).isVisible();
      }

      // The site sometimes serves a "heavy load (queue full)" page; restart the login flow after a pause
      async LoginUser(username:string,password:string){

        const maxAttempts = 5;
        for (let attempt = 1; attempt <= maxAttempts; attempt++) {
            await this.page.goto('https://automationexercise.com/', {
                waitUntil: 'domcontentloaded'
            });

            if (!(await this.isSiteOverloaded())) {
                const loginLink = this.page.getByRole('link', { name: 'Signup / Login' });
                await loginLink.click();
                await this.page.waitForLoadState('domcontentloaded');
                if (!(await this.isSiteOverloaded())) break;
            }

            if (attempt === maxAttempts) {
                throw new Error(`Site still under heavy load after ${maxAttempts} attempts`);
            }
            console.log(`Site under heavy load, restarting login (attempt ${attempt}/${maxAttempts})`);
            await this.page.waitForTimeout(5000 * attempt);
        }

        expect(this.page.url()).toContain('https://automationexercise.com/login');


        await expect(this.page.getByText('Login to your account')).toBeVisible();



         await this.page.locator('input[data-qa="login-email"]').fill(username);
         await this.page.locator('input[data-qa="login-password"]').fill(password);
         await this.page.getByRole('button', { name: 'Login' }).click();

     


      }





}