const {test, expect} = require('@playwright/test');
const {POManager} = require('../../pages/POManager');
const users = require('../../data/users.json');
const messages = require('../../data/messages.json');

test("TC_LOGIN_003: Invalid Username", async ({page}) => {
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();

    await loginPage.navigate();
    await loginPage.login(users.invalidUsername.username, users.invalidUsername.password);
    const errorMsg = await loginPage.getErrorMessage();
    expect(errorMsg).toBe(messages.errors.invalidCredentials);

});

test("TC_LOGIN_004: Invalid Password", async ({page}) => {
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();

    await loginPage.navigate();
    await loginPage.login(users.invalidPassword.username, users.invalidPassword.password);
    const errorMsg = await loginPage.getErrorMessage();
    expect(errorMsg).toBe(messages.errors.invalidCredentials);
    
});

test("TC_LOGIN_005: Empty Username and Password", async ({page}) => {
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();

    await loginPage.navigate();
    await loginPage.login(users.emptyCredentials.username, users.emptyCredentials.password);
    const errorMsg = await loginPage.getErrorMessage();
    expect(errorMsg).toBe(messages.errors.usernameRequired);
    
});

test("TC_LOGIN_006: Locked Out User", async ({page}) => {
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();

    await loginPage.navigate();
    await loginPage.login(users.lockedUser.username, users.lockedUser.password);
    const errorMsg = await loginPage.getErrorMessage();
    expect(errorMsg).toBe(messages.errors.lockedUser);
    
});