import { Page } from "@playwright/test";
import { cartPageLocators } from "../locators/cartPageLocators";


export class CartPage {
    constructor(private page: Page) {

    }

    async clickOnContinueShopping() {
        await this.page.locator(cartPageLocators.continueShoppingButton).click();

    }
    async getCartPageElements() {
        return
        {
            cartTile: this.page.locator(cartPageLocators.cartTile);
            shoppingCart: this.page.locator(cartPageLocators.continueShoppingButton);
            checkOut: this.page.locator(cartPageLocators.checkOutButton);
        }

    }

    async getCartProducts()
    {
     const allNames = await this.page.locator(cartPageLocators.productNames).allTextContents();
             const allDescription = await this.page.locator(cartPageLocators.productDescription).allTextContents();
             const allPrice = await this.page.locator(cartPageLocators.productPrices).allTextContents();
     
             const allCartProducts = allNames.map((_, i) =>
             ({
                 name: allNames[i].trim(),
                 description: allDescription[i].trim(),
                 price: allPrice[i].trim()
     
             }))
             return allCartProducts;



    }

    async removeFirstProduct()
    {
        await this.page.locator(cartPageLocators.removeButton).click();
    }
    async clickcheckoutButton()
    {
        await this.page.locator(cartPageLocators.checkOutButton).click();
    }
}