
const fs = require('fs');
const path = require('path');

function saveCredentials(email, password) {
    const filePath = path.join(__dirname, '../test-data/loginCredentials.json');
    const credentials = {
        email: email,
        password: password
    };
    fs.writeFileSync(filePath, JSON.stringify(credentials, null, 4));
}

module.exports = saveCredentials;
