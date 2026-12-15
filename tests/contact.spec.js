
const { test, expect } = require('../fixtures/testFixtures');
const path = require('path');

test('Submit Contact form successfully', async ({page,homePage,contactPage}) => {
    // Navigate to Contact page
    await page.goto('/');
    await homePage.clickContact();
    // Verify Contact page heading
    await expect(contactPage.contactHeading).toHaveText('Contact');
    console.log('Contact page opened successfully');
    // Contact form test data
    const contactData = {
        firstName: 'Parvathy',
        lastName: 'G',
        email: 'parvathy.test@example.com',
        subject: 'customer-service',
        message: 'I recently visited your website and would like to know more about your products, features, pricing, and warranty details. Please share additional information to help me choose the right products. Thank you.'
    };
    // Fill contact form
    await contactPage.fillContactForm(contactData);
    console.log('Contact form details entered successfully');
    // Upload attachment
    const filePath = path.join(__dirname, '../test-data/attachment.txt');
    await contactPage.uploadAttachment(filePath);
    await expect(contactPage.attachment).toHaveValue(/attachment\.txt/);
    console.log('Attachment uploaded successfully');
    // Submit form
    await contactPage.submitContactForm();
    console.log('Contact form submitted successfully');

});
