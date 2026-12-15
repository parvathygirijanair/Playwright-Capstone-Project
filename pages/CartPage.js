
class CartPage {

    constructor(page) {
        this.page = page;
        // Cart navigation
        this.cartIcon = page.locator('[data-test="nav-cart"]');
        // Product details
        this.productTitle = page.locator('[data-test="product-title"]');
        this.productQuantity = page.locator('[data-test="product-quantity"]');
        this.proceedCheckout = page.locator('[data-test="proceed-1"]');
    }

    async clickCart() {
        await this.cartIcon.click();
    }

    async getProductName() {
        return await this.productTitle.textContent();
    }

    async getProductQuantity() {
        return await this.productQuantity.inputValue();
    }
    async proceedToCheckout() {
        await this.proceedCheckout.click();
    }
}

module.exports = CartPage;
