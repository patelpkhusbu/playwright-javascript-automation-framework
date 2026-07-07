const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class InventoryPage extends BasePage{

    constructor(page){
        super(page);
        this.page = page;
        this.inventoryTitle = page.locator('.title');
        this.inventoryItems = page.locator(".inventory_item"); 
        this.sortDropdown = page.locator(".product_sort_container");
        this.productNames = page.locator(".inventory_item_name");
        this.productPrices = page.locator(".inventory_item_price");
        this.cartBtn = page.locator(".shopping_cart_link");
    }

    async verifyInventoryPageDisplayed(){
        await expect(this.inventoryTitle).toHaveText('Products');
    }

    getAllProducts(){
        return this.inventoryItems;
    }

    async addProductToCart(productName){
        await this.inventoryItems
        .filter({hasText: productName})
        .getByRole("button", {name: 'Add to cart'})
        .click();
    }

    async addMultipleProducts(products) {
        for (const product of products){
            await this.addProductToCart(product);
        }
    }

    async addFirstProductToCart(){
        this.getProducts().first().getByRole("button", {name: 'Add to cart'}).click();
    }

    async sortProducts(option){
        await this.sortDropdown.selectOption({value: option});
    }

    async getAllProductNames(){
        return await this.productNames.allTextContents();
    }

    async getAllProductPrices(){
        return await this.productPrices.allTextContents();
    }

    async removeProductFromCart(productName) {
        await this.inventoryItems
        .filter({hasText: productName})
        .getByRole("button", {name: 'Remove'}).click();
    }

    async openCart(){
        await this.cartBtn.click();
    }

    async verifyProductButtonText(productName, expectedText) {
        await expect(
            this.inventoryItems
            .filter({ hasText: productName })
            .getByRole("button")
        ).toHaveText(expectedText);
    }   
}

module.exports = { InventoryPage };