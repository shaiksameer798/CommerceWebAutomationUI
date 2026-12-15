import { Page, Locator, expect } from '@playwright/test';
import Logger from '../utils/Logger';

export default class VerifyTestCasesPage {
    constructor(private page: Page) {
    }


    async verifyTestCasesPage() {


        await expect(this.page).toHaveURL('/');

        await this.page.getByRole('list').filter({ has: this.page.getByRole('link', { name: 'Test Cases' }) }).getByRole('link', { name: 'Test Cases' }).click();


        await expect(this.page.locator('h2').filter({ hasText: 'Test Cases' })).toBeVisible();

        await expect(this.page).toHaveURL(/\/test_cases$/);
        Logger.info('Test Cases page loaded successfully');
    }

}
