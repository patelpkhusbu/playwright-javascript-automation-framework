const {test} = require('@playwright/test');
const {POManager} = require('../../pages/POManager');
const users = require('../../data/users.json');

test("TC_LOGIN_001: Valid Login", async ({page}) => {
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    const inventoryPage = poManager.getInventoryPage();

    await loginPage.navigate();
    await loginPage.login(users.standardUser.username, users.standardUser.password);
    await inventoryPage.verifyInventoryPageDisplayed();
});

test("TC_LOGIN_002: Logout Successfully", async ({page}) => {
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    const inventoryPage = poManager.getInventoryPage();

    await loginPage.navigate();
    await loginPage.login(users.standardUser.username, users.standardUser.password);
    await inventoryPage.logout();
    await loginPage.verifyLoginPageDisplayed();
});