const XLSX = require("xlsx");

function updateResult(filePath, tcid, status) {

    const workbook = XLSX.readFile(filePath);
    const sheetName = "Login_TestCases";

    const sheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(sheet);

    const row = data.find(r => r.TCID === tcid);

    if (row) {
        row.Status = status;
        row.ExecutionTime = new Date().toLocaleString();
    }

    workbook.Sheets[sheetName] =
        XLSX.utils.json_to_sheet(data);

    XLSX.writeFile(workbook, filePath);
}

module.exports = { updateResult };