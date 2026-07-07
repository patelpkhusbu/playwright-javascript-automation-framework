
class CheckoutPage{

    constructor(page){
        this.page = page;
        this.firstName = page.getByPlaceholder("First Name");
        this.lastName = page.getByPlaceholder("Last Name");
        this.postalCode = page.locator("#postal-code");
        this.continueBtn = page.locator("#continue");
        this.cancelBtn = page.locator("#cancel");
        this.errorMessage = page.locator("h3");
    }

    async enterFirstName(firstname) {
        await this.firstName.fill(firstname);
    }

    async enterLastName(lastname) {
        await this.lastName.fill(lastname);
    }

    async enterPostalCode(postalcode) {
        await this.postalCode.fill(postalcode);
    }

    async continueCheckout() {
        await this.continueBtn.click();
    }
    
    async getErrorMessage() {
        return await this.errorMessage.textContent();
    }

    async clickCancel(){
        await this.cancelBtn.click();
    }

    async checkoutCustomerInformation(firstName, lastName, postalCode) {
        await this.enterFirstName(firstName);
        await this.enterLastName(lastName);
        await this.enterPostalCode(postalCode);
        await this.continueCheckout();
    }   

}

module.exports = {CheckoutPage};