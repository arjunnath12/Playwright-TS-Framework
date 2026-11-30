import { test, expect } from '@playwright/test';
import { BASE_URL, USERNAME, PASSWORD } from '../utils/envConfig';
import { ProductPage } from '../pages/ProductPage';
import { LoginPage } from '../pages/LoginPage';
import { LoginLocators } from '../locators/LoginLocators';
import { productPageLocators } from '../locators/ProductPageLocators';
import { productsToCart } from '../test-data/products';
import { CartPage } from '../pages/CartPage';


test.describe("Cart Page Validation", () => {

    let loginPage: LoginPage
    let productPage: ProductPage
    let cartPage: CartPage

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);
        cartPage = new CartPage(page);

        await page.goto(BASE_URL);
        await loginPage.login(USERNAME, PASSWORD);
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    })

    test("Validate cart page URL and UI elements", async ({ page }) => {
        await productPage.addFirtProductToCart();
        await productPage.clickOnCartLink();
        await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")
        await cartPage.getCartPageElements();
        await expect(page.getByText("Your Cart")).toBeVisible();
        await expect(page.locator('[data-test="shopping-cart-link"]')).toBeVisible();
        await expect(page.locator('[data-test="checkout"]')).toBeVisible();
    })

    test("Validate continue shopping functionality", async ({ page }) => {
        await productPage.addFirtProductToCart();
        await productPage.clickOnCartLink();
        await cartPage.clickOnContinueShopping();
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")


    })
    test("Validate First Product in the Cart Page", async ({ page }) => {
        const firstProduct = await productPage.getFirstProductDetails();
        await productPage.addFirtProductToCart();
        await productPage.clickOnCartLink();
        await page.waitForTimeout(2000)
        const cartProducts = await cartPage.getCartProducts();
        expect(cartProducts[0]).toEqual(firstProduct);

    })

    test("Validate all products added to the cart page", async ({ page }) => {
        const allProductsDetails = await productPage.getAllProductDetails();
        await productPage.addAllProductsToCart();
        await productPage.clickOnCartLink();
        const cartProducts = await cartPage.getCartProducts();
        expect(cartProducts).toEqual(allProductsDetails);

    })
    test("Validate specfic products added to the cart page", async ({ page }) => {
        const getSpecificProductDetails = await productPage.getSpecificProductDetails(productsToCart);
        await productPage.addSpecificProductsToCart(productsToCart);
        await productPage.clickOnCartLink();
        const cartProducts = await cartPage.getCartProducts();
        expect(cartProducts).toEqual(getSpecificProductDetails);

    })
    test.only("Validate remove product functionalilty", async ({ page }) => {
        await productPage.addAllProductsToCart();
        await productPage.clickOnCartLink();

        const initialProducts = await cartPage.getCartProducts();
        expect(initialProducts.length).toBeGreaterThan(0)
        await cartPage.removeFirstProduct();

        const updatedCartProducts = await cartPage.getCartProducts();
        expect(updatedCartProducts.length).toBe(initialProducts.length - 1);


    })
})