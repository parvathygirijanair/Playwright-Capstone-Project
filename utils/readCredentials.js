
const fs = require('fs');
const path = require('path');

function readCredentials() {

    const filePath = path.join(__dirname, '../test-data/loginCredentials.json');
    const credentials = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    return credentials;
}

module.exports = readCredentials;
