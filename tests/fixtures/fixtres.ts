import { test as base } from '@playwright/test';

import Login from '../pages/login';
import removeproduct from '../pages/Remove Products From Cart';

import  SignUp from '../pages/SignUp';
import Logout from '../pages/logout';

import VerifyTestCasesPage from '../pages/Verify Test Cases Page';
      import ContactUsForm from '../pages/ContactUsForm';

      import ProductPage from '../pages/product';
import MultipleProductValidation from '../pages/Multiple Product Validation'; 

import SearchProductPage from '../pages/Search Product'; 

import AddProductsInCartPage from '../pages/Add Products in Cart';

import VerifyProductQuantityInCartPage from '../pages/Verify Product quantity in Cart'; 
import { reuse } from '../utils/reuse';
type BookingAPIFixture = {
  login: Login;
  signUp: SignUp;
  logout: Logout;
  contactUsForm: ContactUsForm;
  verifyTestCases: VerifyTestCasesPage;
  productPage: ProductPage;
  searchProductPage: SearchProductPage;
  addProductsInCartPage: AddProductsInCartPage;
  verifyProductQuantityInCartPage: VerifyProductQuantityInCartPage;
  multipleProductValidation: MultipleProductValidation;
  reuse: reuse;
  removeProductFromCart: removeproduct;
};

export const test = base.extend<BookingAPIFixture>({
  login: async ({ page }, use) => {
    const login = new Login(page);

   await login.LoginUser("sameer1796306824902@gmail.com", "Sameer@123");

           
    await use(login);
  },
  signUp: async ({ page }, use) => {
    const signUp = new SignUp(page);
    await use(signUp);
  },
  logout: async ({ page }, use) => {
    const logout = new Logout(page);
    await use(logout);
  },
  contactUsForm: async ({ page }, use) => {
    const contactUsForm = new ContactUsForm(page);
    await use(contactUsForm);
  },
  verifyTestCases: async ({ page }, use) => {
    const verifyTestCases = new VerifyTestCasesPage(page);
    await use(verifyTestCases);
  },
  productPage: async ({ page }, use) => {
    const productPage = new ProductPage(page);
    await use(productPage);
  },
  searchProductPage: async ({ page }, use) => {
    const searchProductPage = new SearchProductPage(page);
    await use(searchProductPage);
  },
  addProductsInCartPage: async ({ page }, use) => {
    const addProductsInCartPage = new AddProductsInCartPage(page);
    await use(addProductsInCartPage);
  },
  verifyProductQuantityInCartPage: async ({ page }, use) => {
    const verifyProductQuantityInCartPage = new VerifyProductQuantityInCartPage(page);
    await use(verifyProductQuantityInCartPage);
  },
  multipleProductValidation: async ({ page }, use) => {
    const multipleProductValidation = new MultipleProductValidation(page);
    await use(multipleProductValidation);
  },
  reuse: async ({ page }, use) => {
    const reuseInstance = new reuse(page);
    await use(reuseInstance);
  },
  removeProductFromCart: async ({ page }, use) => {
    const removeProductFromCart = new removeproduct(page);
    await use(removeProductFromCart);
  },
});
