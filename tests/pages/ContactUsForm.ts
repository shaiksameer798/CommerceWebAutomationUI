
import { Page, expect } from '@playwright/test';
import Logger from '../utils/Logger';


export default class ContactUsForm {


    constructor(private page:Page)
    {

    }


      async contactUs()
      {


        
          
        await this.page.getByRole('link',{ name: 'Contact us'}).click();
        expect(this.page.url()).toContain('contact');
        await expect(this.page.getByRole('heading', { name: 'Get In Touch' })).toBeVisible();


        Logger.info('Contact Us page loaded successfully');

        Logger.info("Enter Name");
        await this.page.locator('input[data-qa="name"]').fill('Test User');

        Logger.info("Enter Email");
        await this.page.locator('input[data-qa="email"]').fill('test@example.com');

        Logger.info("Enter Subject");
        await this.page.locator('input[data-qa="subject"]').fill('Test Subject');

        Logger.info("Enter Message");
        await this.page.locator('textarea[data-qa="message"]').fill('Test Message');


        Logger.info('Contact Us form filled successfully');



        Logger.info("Submit  button");
        await this.page.getByRole('button', { name: 'Submit' }).click();


    
    }


}