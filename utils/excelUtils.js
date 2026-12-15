
// const xlsx = require('xlsx');
// const path = require('path');

// function readExcelData() {

//     // Get the Excel file path
//     const filePath = path.join(__dirname, '../test-data/RegistrationData.xlsx');

//     // Read the Excel workbook
//     // const workbook = xlsx.readFile(filePath);
// const workbook = xlsx.readFile(filePath, {
//     cellDates: true
// });
//     // Get the Registration worksheet
//     const worksheet = workbook.Sheets['Registration'];

//     // Convert worksheet data into JavaScript objects
//     // const data = xlsx.utils.sheet_to_json(worksheet);
//     const data = xlsx.utils.sheet_to_json(worksheet, {raw: false,dateNF: 'yyyy-mm-dd'});
//     return data;
// }

// module.exports = readExcelData;

const xlsx = require('xlsx');
const path = require('path');

function readExcelData() {
    const filePath = path.join(__dirname, '../test-data/RegistrationData.xlsx');
    const workbook = xlsx.readFile(filePath, {
        cellDates: true
    });
    const worksheet = workbook.Sheets['Registration'];
    const data = xlsx.utils.sheet_to_json(worksheet, {
        raw: false,
        dateNF: 'yyyy-mm-dd'
    });
    data.forEach(row => {
        if (row.dateOfBirth) {
            row.dateOfBirth = String(row.dateOfBirth).replace(/\//g, '-');
        }
    });
    console.log('Formatted date:', data[0].dateOfBirth);
    return data;
}

module.exports = readExcelData;
