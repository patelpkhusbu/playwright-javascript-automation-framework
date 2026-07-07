const base = require('@playwright/test');
const { POManager } = require('../pages/POManager');
const users = require('../data/users.json');

exports.test = base.test.extend({
    poManager: async ({ page }, use) => {
        const poManager = new POManager(page);
        await use(poManager);
    },

    loggedInPoManager: async ({ page }, use) => {
        const poManager = new POManager(page);
        const loginPage = poManager.getLoginPage();

        await loginPage.navigate();
        await loginPage.login(
            users.standardUser.username,
            users.standardUser.password
        );

        await use(poManager);
    }
});

exports.expect = base.expect;