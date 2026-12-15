
class ProductPage {

    constructor(page) {
        this.page = page;
        // Search locators
        this.searchBox = page.locator('#search-query');
        this.searchButton = page.locator('[data-test="search-submit"]');
        // Product locator
        this.boltCutters = page.locator('img[alt="Bolt Cutters"]');
        //specification locators
        this.handleMaterial = page.locator('[data-test="spec-row"][data-test-spec="handle-material"] [data-test="spec-value-text"]');
        // Quantity locator
        this.increaseQuantity = page.locator('svg[data-icon="plus"]');
        this.addToCartButton = page.locator('[data-test="add-to-cart"]');
        this.addToFavoritesButton = page.locator('[data-test="add-to-favorites"]');
    }

    // Search for a product
    async searchProduct(productName) {
        await this.searchBox.fill(productName);
        await this.searchButton.click();
    }
        async selectBoltCutters() {
        await this.boltCutters.click();
    }
    async getHandleMaterial() {
    return await this.handleMaterial.textContent();
}
       async increaseProductQuantity() {
        await this.increaseQuantity.click();
    }

    async addToCart() {
        await this.addToCartButton.click();
    }

    async addToFavorites() {
        await this.addToFavoritesButton.click();
    }
}

module.exports = ProductPage;
