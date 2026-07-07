const {expect} = require('@playwright/test');

class LoginPage{

    constructor(page){
        this.page = page;
        this.username = page.locator("#user-name");
        this.password = page.locator("#password");
        this.loginBtn = page.locator("#login-button");
        this.errorMsg = page.locator(".error h3");
    }

    async navigate(){
        await this.page.goto('/');
    }

    async enterUsername(username){
        await this.username.fill(username);
    }

    async enterPassword(password){
        await this.password.fill(password);
    }

    async clickLogin(){
        await this.loginBtn.click();
        await this.page.waitForLoadState('networkidle');
    }

    async login(username, password) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }

    async getErrorMessage() {
        return await this.errorMsg.textContent();
    }

    async verifyLoginPageDisplayed() {
        await expect(this.loginBtn).toBeVisible();
    }
    
}


module.exports = {LoginPage};