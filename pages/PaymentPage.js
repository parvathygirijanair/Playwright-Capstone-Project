class PaymentPage {
    constructor(page) {
        this.page = page;

        this.paymentHeading = page.getByRole('heading', {
            name: 'Payment',
            exact: true
        });

        this.paymentMethod = page.locator('[data-test="payment-method"]');

        this.checkPaymentButton = page.locator('[data-test="finish"]');

        this.paymentSuccessMessage = page.locator(
            '[data-test="payment-success-message"]'
        );

        // Exact Confirm button locator
        this.confirmButton = page.locator('[data-test="finish"]')
            .filter({ hasText: 'Confirm' });

        this.orderConfirmation = page.locator('#order-confirmation');
    }

    async selectPaymentMethod(method) {
        await this.paymentMethod.selectOption(method);
    }

    async checkPayment() {
        await this.checkPaymentButton.click();
    }

    async getPaymentSuccessMessage() {
        return await this.paymentSuccessMessage.textContent();
    }

    async confirmOrder() {
        await this.confirmButton.click();
    }
 

    async getOrderConfirmation() {
        return await this.orderConfirmation.textContent();
    }
}

module.exports = PaymentPage;