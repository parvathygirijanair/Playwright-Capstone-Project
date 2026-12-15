const readExcelData = require('./excelUtils');
const generateRegistrationData = require('./fakerUtils');

function getRegistrationData() {
    const excelData = readExcelData()[0];
    const fakerData = generateRegistrationData();
    const registrationData = {
        ...excelData,
        ...fakerData
    };
    return registrationData;
}

module.exports = getRegistrationData;