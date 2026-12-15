
const { test, expect } = require('../fixtures/testFixtures');

test('Sort Hand Tools alphabetically A to Z', async ({ page, homePage }) => {
    await page.goto('/');
    // const homePage = new HomePage(page);
    await homePage.clickCategories();
    await homePage.selectHandTools();
    // Select alphabetical sorting
    await homePage.selectSortAlphabetically();
    // Verify selected sorting option
    await expect(homePage.sortDropdown)
        .toHaveValue('name,asc');
    await homePage.selectMightyCraftBrand();
    await expect(homePage.mightyCraftCheckbox).toBeChecked();
});