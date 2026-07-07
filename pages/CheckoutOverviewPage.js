class CheckoutOverviewPage {

    constructor(page){
        this.page = page;
        this.finishBtn = page.locator("#finish");
        this.subtotalLabel = page.locator(".summary_subtotal_label");
        this.taxLabel = page.locator(".summary_tax_label");
        this.totalLabel = page.locator(".summary_total_label");
        this.productNames = page.locator(".inventory_item_name");
        this.cartItemsNames = page.locator(".inventory_item_name");
    }

    async clickFinish() {
         await this.finishBtn.click();
    }

    async getItemTotal() {
        return await this.subtotalLabel.textContent()
    }

    async getTax() {
        return await this.taxLabel.textContent();
    }

    async getTotal() {
        return await this.totalLabel.textContent();
    }

    async getProductNames(){
        return await this.productNames.allTextContents();
    }

    async getCartProductNames(){
        return await this.cartItemsNames.allTextContents();
    }
}

module.exports = {CheckoutOverviewPage};