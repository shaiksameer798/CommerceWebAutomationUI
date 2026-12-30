import { test as base, accountFor } from './auth.fixture';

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

import CheckoutFlow from '../pages/Checkout Flow'; 
import { reuse } from '../utils/reuse';
import { guardAgainstVignette } from '../utils/adGuard';

import { TestData } from '../utils/Product';



import ViewCategoryProducts from '../pages/View Category Products'; 


  import VerifyBrandSidebarAndBrandNavigation from '../pages/Verify Brand Sidebar and Brand Navigation';
  
  import VerifyBrandProductsAndProductDetails from '../pages/Verify Brand Products and Product Details'; 

  import AddReviewOnProduct from '../pages/Add review on product';
type BookingAPIFixture = {
  viewCategoryProducts: ViewCategoryProducts;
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
  testData: TestData;
  removeProductFromCart: removeproduct;
  checkoutFlow: CheckoutFlow;
  verifyBrandSidebarAndBrandNavigation: VerifyBrandSidebarAndBrandNavigation;
  verifyBrandProductsAndProductDetails: VerifyBrandProductsAndProductDetails;
  addReviewOnProduct: AddReviewOnProduct;
};

export const test = base.extend<BookingAPIFixture>({
  page: async ({ page }, use) => {
    guardAgainstVignette(page);
    await use(page);
  },
  login: [async ({ page }, use, testInfo) => {
    const login = new Login(page);
    const account = accountFor(testInfo.parallelIndex);

    await login.ensureLoggedIn(account.email, account.password);

    await use(login);
  }, { timeout: 90000 }],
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
  testData: async ({ page }, use) => {
    const testData = new TestData();
    await use(testData);
  },
  removeProductFromCart: async ({ page }, use) => {
    const removeProductFromCart = new removeproduct(page);
    await use(removeProductFromCart);
  },
  checkoutFlow: async ({ page , reuse: reuseInstance, testData }, use) => {
    const checkoutFlow = new CheckoutFlow(page, reuseInstance, testData);
    await use(checkoutFlow);
  },
  addReviewOnProduct: async ({ page }, use) => {
    const addReviewOnProduct = new AddReviewOnProduct(page);
    await use(addReviewOnProduct);
  },
  viewCategoryProducts: async ({ page }, use) => {
    const viewCategoryProducts = new ViewCategoryProducts(page);
    await use(viewCategoryProducts);
  },
  verifyBrandSidebarAndBrandNavigation: async ({ page }, use) => {
    const verifyBrandSidebarAndBrandNavigation = new VerifyBrandSidebarAndBrandNavigation(page);
    await use(verifyBrandSidebarAndBrandNavigation);
  },
  verifyBrandProductsAndProductDetails: async ({ page }, use) => {
    const verifyBrandProductsAndProductDetails = new VerifyBrandProductsAndProductDetails(page);
    await use(verifyBrandProductsAndProductDetails);
  },
  
});
