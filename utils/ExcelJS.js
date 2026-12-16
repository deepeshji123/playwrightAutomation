const ExcelJS = require('exceljs');

const workbook = new ExcelJS.Workbook()
workbook.xlsx.readFile('/workspaces/playwrightAutomation/download.xlsx').then(() => {
    const worksheet = workbook.getWorksheet('Sheet 1');
    worksheet.eachRow((row, rowNumber) => {
    row.eachCell((cell, colNumber) => {
        console.log(cell.value);
    });
});
});


