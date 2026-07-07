const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class CartPage extends BasePage{

    constructor(page){
        super(page);
        this.page = page;
        this.cartItems = page.locator(".cart_item");
        this.cartItemsNames = page.locator(".inventory_item_name");
        this.continueShoppingBtn = page.locator("#continue-shopping");
        this.checkoutBtn = page.locator("#checkout");
    }

    async getCartProductNames(){
        return await this.cartItemsNames.allTextContents();
    }

    async removeSingleProduct(item){
        await this.cartItems.filter({hasText: item}).getByRole("button", {name: 'Remove'}).click();
    }

    async removeProducts(items){
        for(const item of items){
            await this.removeSingleProduct(item);
        }
    }

    async clickContinueShopping(){
        await this.continueShoppingBtn.click();
    }

    async clickCheckout(){
        await this.checkoutBtn.click();
    }

}

module.exports = {CartPage};