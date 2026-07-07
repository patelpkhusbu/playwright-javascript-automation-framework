class BasePage{

    constructor(page){
        this.page = page;
        this.cartBadge = page.locator(".shopping_cart_badge");
        this.menuSidebar = page.locator(".bm-burger-button");
        this.logoutBtn = page.locator("#logout_sidebar_link");
        this.closeMenuBtn = page.locator(".bm-cross-button button");
        this.resetAppBtn = page.locator("#reset_sidebar_link");
        this.cartLink = page.locator(".shopping_cart_link");
    }

    async openMenu(){
        await this.menuSidebar.click();
    }

    async logout(){
        await this.openMenu();
        await this.logoutBtn.click();
    }

    async closeMenu() {
        await this.closeMenuBtn.click();
    }

    async getCartBadgeCount(){
        if (await this.cartBadge.count() === 0) {
            return 0;
        }
        return Number(await this.cartBadge.textContent());
    }

    async resetAppState(){
        await this.openMenu();
        await this.resetAppBtn.click();
        await this.closeMenu();
    }

    async openCart() {
        await this.cartLink.click();
    }

    async isLoggedIn() {
        return await this.menuSlidebar.isVisible();
    }

}

module.exports = {BasePage};