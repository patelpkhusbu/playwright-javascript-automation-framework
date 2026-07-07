const {test, expect} = require('../../fixtures/baseFixture');
const products = require('../../data/products.json');
const checkoutData = require('../../data/checkoutData.json');
const message = require('../../data/messages.json');


test("TC_E2E_002: Buy Cheapest Product", async ({loggedInPoManager}) => {
    const inventoryPage = loggedInPoManager.getInventoryPage();
    const cartPage = loggedInPoManager.getCartPage();
    const checkoutPage = loggedInPoManager.getCheckoutPage();
    const checkoutOverviewPage = loggedInPoManager.getCheckoutOverviewPage();
    const checkoutCompletePage = loggedInPoManager.getCheckoutCompletePage();

    const cheapestProduct = Object.values(products).reduce((min, product) => {
        return product.price < min.price ? product : min;
    });
    
    await inventoryPage.addProductToCart(cheapestProduct.name);

    const cartBadgeCount = await inventoryPage.getCartBadgeCount();
    expect(cartBadgeCount).toBe(1);
    await inventoryPage.openCart();

    const cartItems = await cartPage.getCartProductNames();
    expect(cartItems).toContain(cheapestProduct.name);
    await cartPage.clickCheckout();

    await checkoutPage.enterFirstName(checkoutData.validCustomer.firstName);
    await checkoutPage.enterLastName(checkoutData.validCustomer.lastName);
    await checkoutPage.enterPostalCode(checkoutData.validCustomer.postalCode);
    await checkoutPage.continueCheckout();

    const overviewItems = await checkoutOverviewPage.getProductNames();
    expect(overviewItems).toContain(cheapestProduct.name);
    await checkoutOverviewPage.clickFinish();

    const successMessage = await checkoutCompletePage.getSuccessMessage();
    expect(successMessage).toContain(message.success.orderComplete);

});