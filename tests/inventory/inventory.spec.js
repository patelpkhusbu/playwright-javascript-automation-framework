const {test, expect} = require('../../fixtures/baseFixture');
const products = require('../../data/products.json');


test("TC_INV_001: Verify All Products Displayed", async ({loggedInPoManager}) => {
    const inventoryPage = loggedInPoManager.getInventoryPage();

    const totalProducts = await inventoryPage.getAllProducts().count();
    expect(totalProducts).toBe(Object.keys(products).length);

});


test("TC_INV_004: Add One Product to Cart", async ({loggedInPoManager}) => {
    const inventoryPage = loggedInPoManager.getInventoryPage();

    await inventoryPage.addProductToCart(products.backpack.name);
    const cartItem = await inventoryPage.getCartBadgeCount();
    expect(cartItem).toBe(1);

});

test("TC_INV_005: Add Multiple Products", async ({loggedInPoManager}) => {
    const inventoryPage = loggedInPoManager.getInventoryPage();

    await inventoryPage.addMultipleProducts([products.backpack.name,
        products.bikeLight.name, 
        products.onesie.name]);
    const cartItem = await inventoryPage.getCartBadgeCount();
    expect(cartItem).toBe(3);

});