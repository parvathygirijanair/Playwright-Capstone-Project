
const { faker } = require('@faker-js/faker');

function generateRegistrationData() {
    const email = faker.internet.email();
    const phone = faker.string.numeric(10);
    return {
        email,
        phone
    };
}

module.exports = generateRegistrationData;
