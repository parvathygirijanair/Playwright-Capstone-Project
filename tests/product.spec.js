
const { test, expect } = require('../fixtures/testFixtures');
// Test 1: Navigate to Home page
test('Navigate to Home page', async ({ page, homePage }) => {
    await page.goto('/auth/login');
    await homePage.clickHome();
    await expect(page).toHaveURL('https://practicesoftwaretesting.com/');
    console.log('Successfully navigated to Home page');
});

// Test 2: Search and add product to cart
test('Search and add product to cart', async ({ page, productPage }) => {
    await page.goto('/');
    // Search for product
    await productPage.searchProduct('Bolt Cutters');
    // Select product
    await productPage.selectBoltCutters();
    // Verify product specification
    const handleMaterial = await productPage.getHandleMaterial();
    expect(handleMaterial.trim()).toBe('Rubber');
    console.log('Product handle material:', handleMaterial.trim());
    // Increase quantity
    await productPage.increaseProductQuantity();
    // Add product to cart
    await productPage.addToCart();
    // Verify product was added to cart
    await expect(page.locator('[data-test="add-to-cart"]')).toBeVisible();
    console.log('Bolt Cutters added to cart successfully');

});
