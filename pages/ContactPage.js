class ContactPage {

    constructor(page) {
        this.page = page;

        // Contact page heading
        this.contactHeading = page.getByRole('heading', {
            name: 'Contact',
            exact: true
        });

        // Contact form locators
        this.firstName = page.locator('[data-test="first-name"]');
        this.lastName = page.locator('[data-test="last-name"]');
        this.email = page.locator('[data-test="email"]');
        this.subject = page.locator('[data-test="subject"]');
        this.message = page.locator('[data-test="message"]');
        this.attachment = page.locator('[data-test="attachment"]');
        this.submitButton = page.locator('[data-test="contact-submit"]');
    }

    // Fill contact form
    async fillContactForm(contactData) {
        await this.firstName.fill(contactData.firstName);
        await this.lastName.fill(contactData.lastName);
        await this.email.fill(contactData.email);
        await this.subject.selectOption(contactData.subject);
        await this.message.fill(contactData.message);
    }
    async uploadAttachment(filePath) {
    await this.attachment.setInputFiles(filePath);
}

    // Submit contact form
    async submitContactForm() {
        await this.submitButton.click();
    }
}

module.exports = ContactPage;