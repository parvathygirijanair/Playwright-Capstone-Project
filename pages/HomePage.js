
class HomePage {

    constructor(page) {
        this.page = page;
        // Home page locators
        this.homeLink = page.locator('[data-test="nav-home"]');
        //category locators
        this.categoriesButton = page.locator('[data-test="nav-categories"]');
        this.handToolsLink = page.locator('[data-test="nav-hand-tools"]');
        this.sortDropdown = page.locator('[data-test="sort"]');
        this.mightyCraftCheckbox = page.getByLabel('MightyCraft Hardware');
        this.minPriceSlider = page.locator('.ngx-slider-pointer-min');
        this.maxPriceSlider = page.locator('.ngx-slider-pointer-max');
        this.contactLink = page.locator('[data-test="nav-contact"]');
        this.profileMenu = page.locator('[data-test="nav-menu"]');
        this.reportsMenu = page.locator('#reportsDropdown');
        this.statisticsLink = page.locator('[data-test="nav-admin-statistics"]');
        this.signOutLink = page.locator('[data-test="nav-sign-out"]');
    }

    // Navigate to Home page
    async clickHome() {
        await this.homeLink.click();
    }
    //category click
    async clickCategories() {
        await this.categoriesButton.click();
    }
    async selectHandTools() {
        await this.handToolsLink.click();
    }
    async selectSortAlphabetically() {
        await this.sortDropdown.selectOption('name,asc');
    }
    async selectMightyCraftBrand() {
        await this.mightyCraftCheckbox.check();
    }
    async moveSliderToValue(slider, targetValue) {
        const currentValue = Number(
            await slider.getAttribute('aria-valuenow')
        );
        const difference = targetValue - currentValue;
        const key = difference > 0 ? 'ArrowRight' : 'ArrowLeft';
        for (let i = 0; i < Math.abs(difference); i++) {
            await slider.press(key);
        }
    }

    async setPriceRange(min, max) {
        await this.moveSliderToValue(this.minPriceSlider, min);
        await this.moveSliderToValue(this.maxPriceSlider, max);
    }
    async clickContact() {
        await this.contactLink.click();
    }
    async openProfileMenu() {
        await this.profileMenu.click();
    }

    async openReportsMenu() {
        await this.reportsMenu.click();
    }

    async clickStatistics() {
        await this.statisticsLink.click();
    }

    async signOut() {
        await this.signOutLink.click();
    }
}

module.exports = HomePage;
