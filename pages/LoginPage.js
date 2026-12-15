
class LoginPage {

    constructor(page) {
        this.page = page;

        // Login form locators
        this.email = page.locator('#email');
        this.password = page.locator('#password');
        this.loginButton = page.locator('[data-test="login-submit"]');
    }

    // Login method
    async login(email, password) {
        await this.email.fill(email);
        await this.password.fill(password);
        await this.loginButton.click();
    }
}

module.exports = LoginPage;
