const {test, expect} = require('../../fixtures/baseFixture');
const products = require('../../data/products.json');


test("TC_E2E_005: Reset App State", async ({page, loggedInPoManager}) => {

    const productsToAdd = [
        products.backpack.name,
        products.bikeLight.name,
        products.onesie.name
    ];

    const inventoryPage = loggedInPoManager.getInventoryPage();

    await inventoryPage.addMultipleProducts(productsToAdd);

    const cartBadgeCount = await inventoryPage.getCartBadgeCount();
    expect(cartBadgeCount).toBe(3);

    await inventoryPage.resetAppState();
    await page.reload();

    const cartBadgeCountAfterReset = await inventoryPage.getCartBadgeCount();
    expect(cartBadgeCountAfterReset).toBe(0);

    for (const product of productsToAdd) {
        await inventoryPage.verifyProductButtonText(product, "Add to cart");
    }
    
});