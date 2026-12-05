/**
 * Google Apps Script for Dilawar Export Company Quote Form
 * Saves every quote submission into a Google Sheet (exportable to Excel .xlsx)
 * even if the visitor cancels/turns back from WhatsApp.
 *
 * SETUP (2 minutes, 100% free):
 * 1. Open Google Sheets (https://sheets.new) and name it "Dilawar Marine Enquiries".
 * 2. Click Extensions -> Apps Script, delete any default code, and paste this script.
 * 3. Click Deploy -> New deployment -> Select type: "Web app".
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 * 4. Click Deploy, authorize permissions, copy the Web App URL (ends with /exec),
 *    and paste it into `sheetsWebhookUrl` in js/config.js.
 * 5. Share the Google Sheet link (View/Edit) manually with your client!
 */
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];

    // Create header row on first submission
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Timestamp',
        'Full Name',
        'Email',
        'Phone / WhatsApp',
        'Country',
        'Category',
        'Sub-Category / Equipment',
        'Message / Part Details',
        'Page URL'
      ]);
      sheet.getRange(1, 1, 1, 9).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.name || '',
      data.email || '',
      data.phone || '',
      data.country || '',
      data.category || '',
      data.subcategory || '',
      data.message || '',
      data.page_url || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
