import { Page, Locator, expect } from '@playwright/test';
import Logger from '../utils/Logger.ts';

export default class VerifyTestCasesPage {
    constructor(private page: Page) {
    }


    async verifyTestCasesPage() {


        await expect(this.page).toHaveURL('https://automationexercise.com/');

        await this.page.getByRole('list').filter({ has: this.page.getByRole('link', { name: 'Test Cases' }) }).getByRole('link', { name: 'Test Cases' }).click();


        await expect(this.page.locator('h2').filter({ hasText: 'Test Cases' })).toBeVisible();

        await expect(this.page).toHaveURL('https://automationexercise.com/test_cases');
        Logger.info('Test Cases page loaded successfully');
    }

}
