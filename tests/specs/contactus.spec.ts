import { test } from '../fixtures/fixtres';






test("Contact Us form and logout", { tag: ['@regression'] }, async ({ login, contactUsForm,logout }) => {


   await contactUsForm.contactUs();
  
   await logout.logout();
});