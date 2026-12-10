import { Page, expect } from '@playwright/test';

export default class Logout {
    constructor(private page: Page) {
    }



async logout()
{


     await this.page.getByRole('link', { name: 'Logout' }).click();

      expect(this.page.url()).toBe('https://automationexercise.com/login')


      await this.page.locator('[data-qa="signup-name"]').fill('Sameer');
      await this.page.locator('[data-qa="signup-email"]').fill('sameer1796306824902@gmail.com');

      await this.page.getByRole('button', { name: 'Signup' }).click();



      await expect(this.page.getByText("Email Address already exist!")).toBeVisible();
      



}

}