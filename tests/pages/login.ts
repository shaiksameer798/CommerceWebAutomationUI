
import { Page, expect } from '@playwright/test';
export default class Login {
    constructor(private page: Page) {




    }


      async LoginUser(username:string,password:string){




        await this.page.goto('https://automationexercise.com/', {
            waitUntil: 'domcontentloaded'
        });

        await this.page.getByRole('link', {
            name: 'Signup / Login'
        }).click();

        expect(this.page.url()).toContain('https://automationexercise.com/login');


        await expect(this.page.getByText('Login to your account')).toBeVisible();



         await this.page.locator('input[data-qa="login-email"]').fill(username);
         await this.page.locator('input[data-qa="login-password"]').fill(password);
         await this.page.getByRole('button', { name: 'Login' }).click();

     


      }





}