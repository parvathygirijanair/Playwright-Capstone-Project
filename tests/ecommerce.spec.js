
const { test, expect } = require('../fixtures/testFixtures');
const getRegistrationData = require('../utils/registrationData');
const saveCredentials = require('../utils/credentialsUtils');

test('Complete shopping flow from registration to cart', async ({
    page,
    registerPage,
    loginPage,
    homePage,
    productPage,
    cartPage,
    checkoutPage,
    paymentPage
}) => {
    test.setTimeout(90000);

    // 1. Registration
    const userData = getRegistrationData();
    await page.goto('/auth/register');
    await registerPage.registerUser(userData);
    await registerPage.clickRegister();
    await expect(page).toHaveURL(/auth\/login/);
    saveCredentials(userData.email, userData.password);

    // 2. Login
    await loginPage.login(userData.email, userData.password);
    await expect(page).toHaveURL(/account/);

    // 3. Navigate to Home
    await homePage.clickHome();

    // Sort products alphabetically
    await homePage.selectSortAlphabetically();

    // Set price range from 1 to 90
    await homePage.setPriceRange(1, 90);

    // Verify price range
    await expect(homePage.minPriceSlider).toHaveAttribute('aria-valuenow', '1');
    await expect(homePage.maxPriceSlider).toHaveAttribute('aria-valuenow', '90');
    await homePage.selectMightyCraftBrand();
    await expect(homePage.mightyCraftCheckbox).toBeChecked();
    // 4. Search and select product
    await productPage.searchProduct('Bolt Cutters');
    await productPage.selectBoltCutters();
    // Verify product specification
    const handleMaterial = await productPage.getHandleMaterial();
    expect(handleMaterial.trim()).toBe('Rubber');
    // 5. Increase quantity and add to cart
    await productPage.increaseProductQuantity();
    await productPage.addToCart();

    // 6. Open cart
    await cartPage.clickCart();
    await expect(page).toHaveURL(/checkout/);

    // Verify product name
    expect(await cartPage.getProductName()).toContain('Bolt Cutters');

    // Verify product quantity
    expect(await cartPage.getProductQuantity()).toBe('2');

    // 7. Proceed from the cart to checkout
    await cartPage.proceedToCheckout();

    // 8. Continue from the logged-in checkout screen
    await checkoutPage.proceedToCheckout();

    // 9. Enter billing address
    await checkoutPage.enterBillingAddress(userData);

    // Check auto-filled address
    console.log('Street:', await checkoutPage.street.inputValue());
    console.log('City:', await checkoutPage.city.inputValue());
    console.log('State:', await checkoutPage.state.inputValue());

    // 10. Continue to payment
    await checkoutPage.continueFromBillingAddress();

    // 11. Payment
    await expect(paymentPage.paymentHeading).toHaveText('Payment');

    await paymentPage.selectPaymentMethod('cash-on-delivery');

    await expect(paymentPage.paymentMethod)
        .toHaveValue('cash-on-delivery');

    await paymentPage.checkPayment();

    // Verify payment success
    await expect(paymentPage.paymentSuccessMessage).toHaveText('Payment was successful');

    // 12. Confirm order
    await paymentPage.confirmOrder();

    // Verify order confirmation
    await expect(paymentPage.orderConfirmation).toContainText('Thanks for your order!');

    // 13. Sign out
    await homePage.openProfileMenu();
    await homePage.signOut();
});
