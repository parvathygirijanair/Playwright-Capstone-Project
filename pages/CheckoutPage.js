
class CheckoutPage {
    constructor(page) {
        this.page = page;

        // Continue from logged-in screen
        this.proceedCheckout = page.getByRole('button', {
            name: 'Proceed to checkout'
        });

        // Billing address locators
        this.country = page.locator('#country');
        this.postalCode = page.locator('#postal_code');
        this.houseNumber = page.locator('#house_number');
        this.street = page.locator('#street');
        this.city = page.locator('#city');
        this.state = page.locator('#state');

        // Billing address continue button
        this.billingProceedButton = page.locator('[data-test="proceed-3"]');
    }

    async proceedToCheckout() {
        await this.proceedCheckout.click();
    }

    async enterBillingAddress(address) {
        await this.country.selectOption('IN');
        await this.postalCode.fill(address.postalCode);
        await this.houseNumber.fill(address.houseNumber);

        // await this.street.fill(address.street);
        // await this.city.fill(address.city);
        // await this.state.fill(address.state);
    }
    async continueFromBillingAddress() {
        await this.billingProceedButton.click();
    }
}

module.exports = CheckoutPage;
