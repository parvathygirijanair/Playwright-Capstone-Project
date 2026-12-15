
const fs = require('fs');
const path = require('path');

function readAdminCredentials() {
    const filePath = path.join(__dirname, '../test-data/adminCredentials.json');

    const credentials = JSON.parse(
        fs.readFileSync(filePath, 'utf-8')
    );

    return credentials;
}

module.exports = readAdminCredentials;
