const {test, expect} = require('../../fixtures/baseFixture');
const products = require('../../data/products.json');
const checkoutData = require('../../data/checkoutData.json');
const message = require('../../data/messages.json');
const { PriceUtils } = require('../../utils/priceUtils');


test("TC_CHECKOUT_001: Successful Checkout", async ({loggedInPoManager}) => {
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

    await checkoutOverviewPage.clickFinish();

    const successMessage = await checkoutCompletePage.getSuccessMessage();
    expect(successMessage).toBe(message.success.orderComplete);

});

test("TC_CHECKOUT_005: Verify Total Price", async ({loggedInPoManager}) => {
    const inventoryPage = loggedInPoManager.getInventoryPage();
    const cartPage = loggedInPoManager.getCartPage();
    const checkoutPage = loggedInPoManager.getCheckoutPage();
    const checkoutOverviewPage = loggedInPoManager.getCheckoutOverviewPage();

    await inventoryPage.addProductToCart(products.backpack.name);
    await inventoryPage.openCart();
    await cartPage.clickCheckout();

    await checkoutPage.checkoutCustomerInformation(
        checkoutData.validCustomer.firstName,
        checkoutData.validCustomer.lastName,
        checkoutData.validCustomer.postalCode
    );

    const subtotal = PriceUtils.convertPriceToNumber(await checkoutOverviewPage.getItemTotal());
    const tax = PriceUtils.convertPriceToNumber(await checkoutOverviewPage.getTax());
    const total = PriceUtils.convertPriceToNumber(await checkoutOverviewPage.getTotal());

    expect(Number((subtotal + tax).toFixed(2))).toBe(total);
    
});
