// Google Apps Script to receive form submissions and append them to a Google Sheet.
// 1) Create a Google Sheet. In the first row add headers: Timestamp, Name, Phone, Email, Date, Time, Party, Message
// 2) In the Google Apps Script editor (Extensions → Apps Script) create a new script and paste this code.
// 3) Replace `SHEET_NAME` if you used a different sheet name.
// 4) Deploy → New deployment → Select "Web app". Execute as: "Me". Who has access: "Anyone" or "Anyone, even anonymous" (choose per your needs).
// 5) Copy the Web App URL and paste it into `index.html` as GOOGLE_SCRIPT_URL.

const SHEET_NAME = 'Sheet1'; // change if needed

function doGet(e) {
  return ContentService.createTextOutput('OK');
}

function doPost(e) {
  try {
    // e.postData.contents contains the raw body. If we receive JSON, parse it.
    const contentType = (e && e.postData && e.postData.type) || '';
    let data = {};
    if (contentType.indexOf('application/json') !== -1) {
      data = JSON.parse(e.postData.contents);
    } else if (e.parameter) {
      // x-www-form-urlencoded
      data = e.parameter;
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];

    const row = [
      new Date(),
      data.name || '',
      data.phone || '',
      data.email || '',
      data.date || '',
      data.time || '',
      data.party || '',
      data.message || ''
    ];

    sheet.appendRow(row);

    const result = { success: true, message: 'Guardado en Sheet' };
    return ContentService
      .createTextOutput(JSON.stringify(result))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    const result = { success: false, message: err.toString() };
    return ContentService
      .createTextOutput(JSON.stringify(result))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
