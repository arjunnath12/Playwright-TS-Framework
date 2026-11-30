import { Page } from "@playwright/test";
import { productPageLocators } from "../locators/ProductPageLocators";

export class ProductPage {
    constructor(private page: Page) {

    }

    async logout() {
        await this.page.click(productPageLocators.settingIcon);
        await this.page.click(productPageLocators.logoutLink);
    }

    async openAboutPage() {
        await this.page.click(productPageLocators.settingIcon);
        await this.page.click(productPageLocators.aboutLink);
    }

    async validateAllProductsDisplayed() {
        const names = await this.page.locator(productPageLocators.productNames).allTextContents();
        const descriptions = await this.page.locator(productPageLocators.productDescription).allTextContents();
        const prices = await this.page.locator(productPageLocators.productPrices).allTextContents();
        const buttonCount = await this.page.locator(productPageLocators.addToCartButtons).count();

        if (names.length === 0) {
            throw new Error("No products found");
        }

        if (names.length !== descriptions.length || names.length !== prices.length || names.length !== buttonCount) {
            throw new Error("Mismathch between the product Details");
        }
    }

    async addFirtProductToCart() {
        await this.page.locator(productPageLocators.addToCartButtons).first().click();
    }

    async addAllProductsToCart() {
        const buttons = this.page.locator(productPageLocators.addToCartButtons);
        const count = await buttons.count();

        for (let i = 0; i < count; i++) {
            await buttons.nth(i).click();
            await this.page.waitForTimeout(4000);
        }
    }

    async addSpecificProductsToCart(productName: string[]) {
        const addProducts = this.page.locator(productPageLocators.productNames);
        const count = await addProducts.count();
        for (let i = 0; i < count; i++) {
            const name = await addProducts.nth(i).textContent();
            if (name && productName.includes(name.trim())) {
                await this.page.locator(productPageLocators.addToCartButtons).nth(i).click();
                await this.page.waitForTimeout(2000);
            }
        }

    }

    async filterByNameAtoZ() {
        await this.page.selectOption(productPageLocators.filterDropdown, "az");
    }
    async filterByNameZtoA() {
        await this.page.selectOption(productPageLocators.filterDropdown, "za");
        await this.page.waitForTimeout(3000);
    }

    async filterPriceLowtoHigh() {
        await this.page.selectOption(productPageLocators.filterDropdown, "lohi");
        await this.page.waitForTimeout(3000);

    }

    async filterPriceHightoLow() {
        await this.page.selectOption(productPageLocators.filterDropdown, "hilo");
        await this.page.waitForTimeout(3000);
    }

    async getProductNames() {
        return await this.page.locator(productPageLocators.productNames).allTextContents();

    }

    async getProductPrices() {
        const prices = await this.page.locator(productPageLocators.productPrices).allTextContents();
        return prices.map(price => parseFloat(price.replace('$', '')));
    }

    async clickOnCartLink() {
        await this.page.locator(productPageLocators.cartLink).click();
    }

    async getFirstProductDetails() {
        const name = await this.page.locator(productPageLocators.productNames).first().textContent();
        const description = await this.page.locator(productPageLocators.productDescription).first().textContent();
        const price = await this.page.locator(productPageLocators.productPrices).first().textContent();

        return{
            name: name?.trim(),
            description: description?.trim(),
            price: price?.trim(),
        }
    }
    async getAllProductDetails() {
        const allNames = await this.page.locator(productPageLocators.productNames).allTextContents();
        const allDescription = await this.page.locator(productPageLocators.productDescription).allTextContents();
        const allPrice = await this.page.locator(productPageLocators.productPrices).allTextContents();

        const allProducts = allNames.map((_, i) =>
        ({
            name: allNames[i].trim(),
            description: allDescription[i].trim(),
            price: allPrice[i].trim()

        }))
        return allProducts;
        //array of objects [{name,description,price},{},{}]

    }

    async getSpecificProductDetails(productName: string[]) {
        const allNames = await this.page.locator(productPageLocators.productNames).allTextContents();
        const allDescription = await this.page.locator(productPageLocators.productDescription).allTextContents();
        const allPrice = await this.page.locator(productPageLocators.productPrices).allTextContents();

        const allProducts = allNames.map((_, i) =>
        ({
            name: allNames[i].trim(),
            description: allDescription[i].trim(),
            price: allPrice[i].trim()

        }))
        return allProducts.filter(p => productName.includes(p.name));
        //array of objects [{name,description,price},{},{}]


    }
}