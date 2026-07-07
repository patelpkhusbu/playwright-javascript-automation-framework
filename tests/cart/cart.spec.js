const { test, expect } = require('../../fixtures/baseFixture');
const products = require('../../data/products.json');


test("TC_CART_001: Verify Product in Cart", async ({ loggedInPoManager }) => {
    const inventoryPage = loggedInPoManager.getInventoryPage();
    const cartPage = loggedInPoManager.getCartPage();

    await inventoryPage.addProductToCart(products.backpack.name);
    await inventoryPage.openCart();
    
    const cartItems = await cartPage.getCartProductNames();
    expect(cartItems).toContain(products.backpack.name);
});

test("TC_CART_002: Remove Product", async ({loggedInPoManager}) => {
    const inventoryPage = loggedInPoManager.getInventoryPage();
    const cartPage = loggedInPoManager.getCartPage();

    await inventoryPage.addProductToCart(products.backpack.name);
    await inventoryPage.openCart();
    await cartPage.removeProducts([products.backpack.name]);

    const cartItems = await cartPage.getCartProductNames();
    expect(cartItems).not.toContain(products.backpack.name);
});

test("TC_CART_003: Continue Shopping", async ({loggedInPoManager}) => {
    const inventoryPage = loggedInPoManager.getInventoryPage();
    const cartPage = loggedInPoManager.getCartPage();

    await inventoryPage.openCart();
    await cartPage.clickContinueShopping();

    await inventoryPage.verifyInventoryPageDisplayed();

});

test("TC_CART_004: Verify Cart Badge", async ({loggedInPoManager}) => {
    const inventoryPage = loggedInPoManager.getInventoryPage();
    const cartPage = loggedInPoManager.getCartPage();

    await inventoryPage.addMultipleProducts([products.backpack.name,
        products.bikeLight.name, 
        products.onesie.name]);

    await inventoryPage.openCart();
    await cartPage.removeProducts([products.backpack.name]);
    
    const cartItem = await cartPage.getCartBadgeCount();
    await expect(cartItem).toBe(2);

});