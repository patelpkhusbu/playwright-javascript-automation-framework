const {test, expect} = require('../../fixtures/baseFixture');
const sorting = require('../../data/sorting.json');
const { SortUtils } = require('../../utils/sortUtils');



test("TC_INV_002: Verify Products Sort Alphabetically (A to Z)", async ({loggedInPoManager}) => {
    const inventoryPage = loggedInPoManager.getInventoryPage();

    await inventoryPage.sortProducts(sorting.sortOptions.nameAZ);
    const actualProducts = await inventoryPage.getAllProductNames();
    const expectedProducts = SortUtils.sortStringsAZ(actualProducts);
    expect(actualProducts).toEqual(expectedProducts);
});

test("TC_INV_003: Sort Price Low to High", async ({loggedInPoManager}) => {
    const inventoryPage = loggedInPoManager.getInventoryPage();

    await inventoryPage.sortProducts(sorting.sortOptions.priceLowHigh);
    const actualPrices = await inventoryPage.getAllProductPrices();
    const expectedPrices = SortUtils.sortNumbersLowToHigh(actualPrices);
    expect(actualPrices).toEqual(expectedPrices);
    
});