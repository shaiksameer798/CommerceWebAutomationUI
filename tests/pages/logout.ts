import { Page, expect } from '@playwright/test';
import { credentials } from '../utils/env';

export default class Logout {
    constructor(private page: Page) {
    }



async logout()
{


     await this.page.getByRole('link', { name: 'Logout' }).click();

      await expect(this.page).toHaveURL(/\/login$/);


      await this.page.locator('[data-qa="signup-name"]').fill('Sameer');
      await this.page.locator('[data-qa="signup-email"]').fill(credentials.email);

      await this.page.getByRole('button', { name: 'Signup' }).click();



      await expect(this.page.getByText("Email Address already exist!")).toBeVisible();
      



}

}