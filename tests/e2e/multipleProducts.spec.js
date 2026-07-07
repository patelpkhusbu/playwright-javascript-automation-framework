const {test, expect} = require('../../fixtures/baseFixture');
const products = require('../../data/products.json');
const checkoutData = require('../../data/checkoutData.json');
const message = require('../../data/messages.json');


test("TC_E2E_003: Multiple Products Checkout", async ({ loggedInPoManager }) => {
    const productsToAdd = [
        products.backpack.name,
        products.bikeLight.name,
        products.onesie.name
    ];
    const productToRemove = products.backpack.name;

    const inventoryPage = loggedInPoManager.getInventoryPage();
    const cartPage = loggedInPoManager.getCartPage();
    const checkoutPage = loggedInPoManager.getCheckoutPage();
    const checkoutOverviewPage = loggedInPoManager.getCheckoutOverviewPage();
    const checkoutCompletePage = loggedInPoManager.getCheckoutCompletePage();

    await inventoryPage.addMultipleProducts(productsToAdd);

    const cartBadgeCount = await inventoryPage.getCartBadgeCount();
    expect(cartBadgeCount).toBe(3);

    await inventoryPage.openCart();
    await cartPage.removeProducts([productToRemove]);

    const cartItems = await cartPage.getCartProductNames();
    expect(cartItems).toHaveLength(2);
    expect(cartItems).not.toContain(productToRemove);
    expect(cartItems).toContain(products.bikeLight.name);
    expect(cartItems).toContain(products.onesie.name);
    
    await cartPage.clickCheckout();

    await checkoutPage.checkoutCustomerInformation(
        checkoutData.validCustomer.firstName,
        checkoutData.validCustomer.lastName,
        checkoutData.validCustomer.postalCode
    );
    
    await checkoutOverviewPage.clickFinish();

    const successMessage = await checkoutCompletePage.getSuccessMessage();
    expect(successMessage).toBe(message.success.orderComplete);

});