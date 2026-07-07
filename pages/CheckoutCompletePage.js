class CheckoutCompletePage {

    constructor(page){
        this.page = page;
        this.successMsg = page.locator("h2");
    }

    async getSuccessMessage() {
        return await this.successMsg.textContent();
    }

}

module.exports = {CheckoutCompletePage};
