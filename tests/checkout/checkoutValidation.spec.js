const {test, expect} = require('../../fixtures/baseFixture');
const products = require('../../data/products.json');
const checkoutData = require('../../data/checkoutData.json');
const message = require('../../data/messages.json');


test("TC_CHECKOUT_002: Missing First Name", async ({loggedInPoManager}) => {
    const inventoryPage = loggedInPoManager.getInventoryPage();
    const cartPage = loggedInPoManager.getCartPage();
    const checkoutPage = loggedInPoManager.getCheckoutPage();

    await inventoryPage.addProductToCart(products.backpack.name);
    await inventoryPage.openCart();
    await cartPage.clickCheckout();

    await checkoutPage.checkoutCustomerInformation(
        checkoutData.missingFirstName.firstName,
        checkoutData.missingFirstName.lastName,
        checkoutData.missingFirstName.postalCode
    );

    const errorMessage = await checkoutPage.getErrorMessage();
    expect(errorMessage).toBe(message.errors.firstNameRequired);

});

test("TC_CHECKOUT_003: Missing Last Name", async ({loggedInPoManager}) => {
    const inventoryPage = loggedInPoManager.getInventoryPage();
    const cartPage = loggedInPoManager.getCartPage();
    const checkoutPage = loggedInPoManager.getCheckoutPage();

    await inventoryPage.addProductToCart(products.backpack.name);
    await inventoryPage.openCart();
    await cartPage.clickCheckout();

    await checkoutPage.checkoutCustomerInformation(
        checkoutData.missingLastName.firstName,
        checkoutData.missingLastName.lastName,
        checkoutData.missingLastName.postalCode
    );

    const errorMessage = await checkoutPage.getErrorMessage();
    expect(errorMessage).toBe(message.errors.lastNameRequired);

});

test("TC_CHECKOUT_004: Missing Postal Code", async ({loggedInPoManager}) => {
    const inventoryPage = loggedInPoManager.getInventoryPage();
    const cartPage = loggedInPoManager.getCartPage();
    const checkoutPage = loggedInPoManager.getCheckoutPage();

    await inventoryPage.addProductToCart(products.backpack.name);
    await inventoryPage.openCart();
    await cartPage.clickCheckout();

    await checkoutPage.checkoutCustomerInformation(
        checkoutData.missingPostalCode.firstName,
        checkoutData.missingPostalCode.lastName,
        checkoutData.missingPostalCode.postalCode
    );

    const errorMessage = await checkoutPage.getErrorMessage();
    expect(errorMessage).toBe(message.errors.postalCodeRequired);

});
