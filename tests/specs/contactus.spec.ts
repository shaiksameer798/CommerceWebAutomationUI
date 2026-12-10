import { test } from '../fixtures/fixtres';






test("Login", async ({ login, contactUsForm,logout }) => {


   await contactUsForm.contactUs();
  
   await logout.logout();
});