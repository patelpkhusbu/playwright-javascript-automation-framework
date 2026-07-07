const {test, expect} = require('../../fixtures/baseFixture');
const products = require('../../data/products.json');
const checkoutData = require('../../data/checkoutData.json');
const message = require('../../data/messages.json');


test("TC_E2E_001: Complete Purchase", async ({loggedInPoManager}) => {
    const inventoryPage = loggedInPoManager.getInventoryPage();
    const cartPage = loggedInPoManager.getCartPage();
    const checkoutPage = loggedInPoManager.getCheckoutPage();
    const checkoutOverviewPage = loggedInPoManager.getCheckoutOverviewPage();
    const checkoutCompletePage = loggedInPoManager.getCheckoutCompletePage();

    await inventoryPage.addProductToCart(products.backpack.name);
    await inventoryPage.openCart();
    await cartPage.clickCheckout();

    await checkoutPage.checkoutCustomerInformation(
        checkoutData.validCustomer.firstName,
        checkoutData.validCustomer.lastName,
        checkoutData.validCustomer.postalCode
    );

    const overviewItems = await checkoutOverviewPage.getProductNames();
    expect(overviewItems).toContain(products.backpack.name);

    await checkoutOverviewPage.clickFinish();

    const successMessage = await checkoutCompletePage.getSuccessMessage();
    expect(successMessage).toBe(message.success.orderComplete);

});