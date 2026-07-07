const {test, expect} = require('../../fixtures/baseFixture');
const users = require('../../data/users.json');


test("TC_E2E_004: User Can Logout and Login Again Successfully", async ({loggedInPoManager}) => {
    const loginPage = loggedInPoManager.getLoginPage();
    const inventoryPage = loggedInPoManager.getInventoryPage();

    await inventoryPage.verifyInventoryPageDisplayed();

    await inventoryPage.logout();
    await loginPage.verifyLoginPageDisplayed();

    await loginPage.login(
        users.standardUser.username,
        users.standardUser.password
    );

    await inventoryPage.verifyInventoryPageDisplayed();

});