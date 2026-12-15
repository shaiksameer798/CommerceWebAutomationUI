import { Page, Locator, expect } from '@playwright/test';
import Logger from '../utils/Logger.ts';

import SignupData from '../data/Signupdata.json';
export default class SignUp {



    constructor(private page: Page) {
    }

     async RegisterUser()
     {
  await this.page.goto('https://automationexercise.com/', {
  waitUntil: 'networkidle'
});
        await this.page.getByRole('link',{

            name:"Signup / Login"
        }).click();


         expect(this.page.url()).toContain("https://automationexercise.com/login");

console.log(await this.page.context().cookies());
         await expect(this.page.getByText('New User Signup!')).toBeVisible();

await this.page.locator('input[data-qa="signup-name"]').fill(`${SignupData.firstName} ${SignupData.lastName}`);



        

const email = `sameer${Date.now()}@gmail.com`;

await this.page
  .locator('input[data-qa="signup-email"]')
  .fill(email);

console.log(await this.page.context().cookies());
    await this.page.getByRole('button', { name: 'Signup' }).click();

       
    await expect(this.page.getByRole('heading', { name: 'Enter Account Information' })).toBeVisible();


    await this.page.getByRole('textbox', { name: 'Password' }).fill('Sameer@123');


    Logger.info('Selecting newsletter and special offers preferences');
    await this.page.getByRole('checkbox', { name: 'Sign up for our newsletter!' }).check();


await this.page.screenshot({ path: 'before-checkbox.png' });

const count = await this.page
  .getByRole('checkbox', {
    name: 'Receive special offers from our partners!'
  })
  .count();

console.log('Checkbox Count:', count);

    Logger.info('Selecting special offers preference');
   const partnerCheckbox = this.page.getByRole('checkbox', {
  name: 'Receive special offers from our partners!'
});

await partnerCheckbox.scrollIntoViewIfNeeded();
await partnerCheckbox.check({ force: true });



    Logger.info('Filling in First Name');
    await this.page.getByRole('textbox', { name: 'First name ' }).fill(`${SignupData.firstName}`);


    Logger.info('Filling in Last Name');
    await this.page.getByRole('textbox', { name: 'Last name ' }).fill(`${SignupData.lastName}`);



    Logger.info('Filling in company and address information');
    await this.page.locator('input[data-qa="company"]').fill(`${SignupData.company}`);



    await this.page.locator('[data-qa="address"]').fill(`${SignupData.address}`);

    Logger.info('Filling in state information');
    await this.page.locator('input[data-qa="state"]').fill(`${SignupData.state}`);



    Logger.info('Filling in city information');
    await this.page.locator('input[data-qa="city"]').fill(`${SignupData.city}`);

    Logger.info('Filling in zipcode information');
    await this.page.locator('input[data-qa="zipcode"]').fill(`${SignupData.zipCode}`);


    Logger.info('Filling in mobile number information');
    await this.page.locator('input[data-qa="mobile_number"]').fill(`${SignupData.mobileNumber}`);


    Logger.info('Creating account');
    await this.page.getByRole('button', { name: 'Create Account' }).click();



        expect(this.page.url()).toContain("https://automationexercise.com/account_created");

        await expect(this.page.getByRole('heading', { name: 'Account Created!' })).toBeVisible();


        await this.page.getByRole('link', { name: 'Continue' }).click();
    
       await this.page.pause();


    }

}