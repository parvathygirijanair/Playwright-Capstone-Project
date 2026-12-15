
class AdminReportsPage {

    constructor(page) {
        this.page = page;
        this.pageTitle = page.locator('[data-test="page-title"]');
        // Report sections
        this.bestSellingCategories = page.locator('app-statistics div.col-md-6').filter({
            has: page.getByRole('heading', {
                name: 'Top 10 Best Selling Categories'
            })
        });

        this.mostPurchasedProducts = page.locator('app-statistics div.col-md-6').filter({
            has: page.getByRole('heading', {
                name: 'Top 10 Most Purchased Products'
            })
        });

        this.customersByCountry = page.locator('app-statistics div.col-md-6').filter({
            has: page.getByRole('heading', {
                name: 'Customers By Country'
            })
        });

        this.totalSalesPerCountry = page
            .locator('app-statistics div.col-md-6')
            .filter({
                has: page.getByRole('heading', {
                    name: 'Total Sales Per Country'
                })
            });
    }

    async getBestSellingCategories() {
        return await this.bestSellingCategories
            .locator('tbody tr')
            .allInnerTexts();
    }

    async getMostPurchasedProducts() {
        return await this.mostPurchasedProducts
            .locator('tbody tr')
            .allInnerTexts();
    }

    async getCustomersByCountry() {
        return await this.customersByCountry
            .locator('tbody tr')
            .allInnerTexts();
    }

    async getTotalSalesPerCountry() {
        return await this.totalSalesPerCountry
            .locator('tbody tr')
            .allInnerTexts();
    }
}

module.exports = AdminReportsPage;
