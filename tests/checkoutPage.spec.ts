import { test, expect } from '@playwright/test';
import { BASE_URL, USERNAME, PASSWORD } from '../utils/envConfig';
import { ProductPage } from '../pages/ProductPage';
import { LoginPage } from '../pages/LoginPage';
import { LoginLocators } from '../locators/LoginLocators';
import { CartPage } from '../pages/CartPage';
import { checkoutData } from '../test-data/checkoutData';
import { CheckoutPage } from '../pages/CheckoutPage';


test.describe("Cart Page Validation", () => {

    let loginPage: LoginPage
    let productPage: ProductPage
    let cartPage: CartPage
    let checkoutPage : CheckoutPage

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);
        cartPage = new CartPage(page);
        checkoutPage =  new CheckoutPage(page)

        await page.goto(BASE_URL);
        await loginPage.login(USERNAME, PASSWORD);
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
        await productPage.addFirtProductToCart();
        await productPage.clickOnCartLink();

    })
    test("validate Checkout page UI elements and url", async({page})=>
    {
       await cartPage.clickcheckoutButton();
       await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html");
       const elements = await checkoutPage.getcheckoutElements();
       await expect(elements.cancel).toBeVisible();
       await expect(elements.continue).toBeVisible();
       await expect(elements.pageInfo).toBeVisible();
    })
     test("validate cancel button", async({page})=>
    {
        await cartPage.clickcheckoutButton();
        await checkoutPage.clickCancel();
        await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");
    })
     test("validate continue button", async({page})=>
    {
        await cartPage.clickcheckoutButton();
        await checkoutPage.fillCheckoutDetail(checkoutData.firstName,checkoutData.lastName,checkoutData.postCode);
        await checkoutPage.clickOnContinue();
        
    })
    test.only("Validate the error when clicking on continue with no data",async({page})=>
    {
        await cartPage.clickcheckoutButton();
        await checkoutPage.clickOnContinue();
        const error = await checkoutPage.getErrorMessage();
        await expect(error?.trim()).toBe("Error: First Name is required");

    })
})




