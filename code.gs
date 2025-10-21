const SHEET_NAME = 'Sheet1';          // <--- change if your sheet has different name
const RECEIVER = '';                 // <--- put email or leave blank to open draft with empty To

function sendChartScreenshot() {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      SpreadsheetApp.getUi().alert('Sheet "' + SHEET_NAME + '" not found.');
      return;
    }
    const charts = sheet.getCharts();
    if (!charts || charts.length === 0) {
      SpreadsheetApp.getUi().alert('No charts found on sheet "' + SHEET_NAME + '".');
      return;
    }
    const chartIndex = 0;
    const chart = charts[chartIndex];
    const chartBlob = chart.getAs('image/png').setName('chart.png');
    const subject = "Chart Screenshot";
    const body = "Hello,\n\nPlease find the chart attached.\n\nRegards,\n" + Session.getActiveUser().getEmail();
    GmailApp.createDraft(RECEIVER, subject, body, { attachments: [chartBlob] });
    SpreadsheetApp.getUi().alert('Gmail draft created with chart attached. Open Gmail to edit/send.');
  } catch (err) {
    SpreadsheetApp.getUi().alert('Error: ' + err.message);
  }
}

/* --------------------------
  If you want to SEND directly (no draft), use this function instead.
  Be careful: this will immediately send the email.
---------------------------*/
function sendChartDirectly() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME);
  const charts = sheet.getCharts();
  const chartBlob = charts[0].getAs('image/png').setName('chart.png');
  GmailApp.sendEmail(RECEIVER, "Chart Screenshot (sent)", "See attached chart.", { attachments: [chartBlob] });
}


// Added main Apps Script code
