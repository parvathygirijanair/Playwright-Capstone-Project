
class RegisterPage {

    constructor(page) {
        this.page = page;
        this.firstName = page.locator('#first_name');
        this.lastName = page.locator('#last_name');
        this.dateOfBirth = page.locator('#dob');
        this.country = page.locator('#country');
        this.postalCode = page.locator('#postal_code');
        this.houseNumber = page.locator('#house_number');
        this.street = page.locator('#street');
        this.city = page.locator('#city');
        this.state = page.locator('#state');
        this.phone = page.locator('#phone');
        this.email = page.locator('#email');
        this.password = page.locator('#password');
        this.registerButton = page.locator('[data-test="register-submit"]');
    }

    async selectCountry(countryCode) {
        await this.country.selectOption(countryCode);
    }

    async enterDateOfBirth(dob) {
        await this.dateOfBirth.fill(dob);
    }

    async enterPostalCode(postalCode) {
        await this.postalCode.fill(postalCode);
    }

    async enterHouseNumber(houseNumber) {
        await this.houseNumber.fill(houseNumber);
    }

    async enterStreet(street) {
        await this.street.fill(street);
    }

    async enterCity(city) {
        await this.city.fill(city);
    }

    async enterState(state) {
        await this.state.fill(state);
    }

    async enterPhone(phone) {
        await this.phone.fill(phone);
    }

    async enterEmail(email) {
        await this.email.fill(email);
    }

    async enterPassword(password) {
        await this.password.fill(password);
    }

    async registerUser(userData) {
        await this.firstName.fill(userData.firstName);
        await this.lastName.fill(userData.lastName);
        await this.dateOfBirth.fill(userData.dateOfBirth);

        await this.selectCountry('IN');

        await this.postalCode.fill(userData.postalCode);
        await this.houseNumber.fill(userData.houseNumber);

        await this.street.fill(userData.street);
        await this.city.fill(userData.city);
        await this.state.fill(userData.state);

        await this.phone.fill(userData.phone);
        await this.email.fill(userData.email);
        await this.password.fill(userData.password);
    }

    async clickRegister() {
        await this.registerButton.click();
    }
}

module.exports = RegisterPage;
