
const { test, expect } = require('../fixtures/testFixtures');

test('Verify product details in cart', async ({page,productPage,cartPage}) => {
    await page.goto('/');
    // Search and select product
    await productPage.searchProduct('Bolt Cutters');
    await productPage.selectBoltCutters();
    // Increase quantity to 2
    await productPage.increaseProductQuantity();
    // Add product to cart
    await productPage.addToCart();
    console.log('Bolt Cutters added to cart');
    // Navigate to cart
    await cartPage.clickCart();
    // Verify cart page
    await expect(page).toHaveURL(/checkout/);
    // Verify product name
    await expect(cartPage.productTitle).toContainText('Bolt Cutters');
    console.log('Product Name:', await cartPage.productTitle.innerText());
    // Verify product quantity
    await expect(cartPage.productQuantity).toHaveValue('2');
    console.log('Product Quantity:', await cartPage.productQuantity.inputValue());
    console.log('Cart verification completed successfully');

});
