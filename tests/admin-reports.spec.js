
const { test, expect } = require('../fixtures/testFixtures');
const readAdminCredentials = require('../utils/readAdminCredentials');

test('Admin login and verify Statistics reports', async ({page,adminLoginPage,adminReportsPage}) => {
    // 1. Read admin credentials
    const adminData = readAdminCredentials();
    // 2. Navigate to login
    await page.goto('/auth/login');
    // 3. Admin login
    await adminLoginPage.login(adminData.email,adminData.password);
    await expect(page).toHaveURL(/admin\/dashboard/);
    console.log('Admin login successful');
    // 4. Open the Statistics report directly
    await page.goto('/admin/reports/statistics');
    await expect(page).toHaveURL(/admin\/reports\/statistics/);
    await expect(adminReportsPage.pageTitle).toBeVisible();
    console.log('\nStatistics page opened successfully');
    console.log('Page Title:', await adminReportsPage.pageTitle.innerText());
    // 5. Print report data
    console.log('\nTop 10 Best Selling Categories:');
    console.log(await adminReportsPage.getBestSellingCategories());
    console.log('\nTop 10 Most Purchased Products:');
    console.log(await adminReportsPage.getMostPurchasedProducts());
    console.log('\nCustomers By Country:');
    console.log(await adminReportsPage.getCustomersByCountry());
    console.log('\nTotal Sales Per Country:');
    console.log(await adminReportsPage.getTotalSalesPerCountry());

});
