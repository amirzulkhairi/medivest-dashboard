const SHEET_ID = '1pc70kL3eA4JxoukcT3cknR4mQbnCvJjwe_S7yAf1yKY';
const TAB = 'Sheet1';

function doGet() {
  return json({ok: true, message: 'Dashboard API is running. Data requires an authorised POST request.'});
}

function doPost(e) {
  try {
    const key = PropertiesService.getScriptProperties().getProperty('API_KEY');
    const body = JSON.parse(e.postData.contents);
    if (!key || body.key !== key) return json({error: 'Unauthorised'});
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(TAB);
    const range = sheet.getRange(1, 1, Math.max(1, sheet.getLastRow()), 5);
    const values = range.getValues();
    const displayed = range.getDisplayValues();
    const expected = ['Month','Hospital','Service','Fee_RM','Deduction_RM'];
    if (expected.some((x,i) => String(values[0][i]).trim() !== x)) {
      return json({error:'Unexpected column headings'});
    }
    const data = [];
    for (let i = 1; i < values.length; i++) {
      if (values[i].every(v => v === '')) continue;
      const [month, hospital, service] = displayed[i].map(v => v.trim());
      const fee = values[i][3], deduction = values[i][4];
      if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month) || !hospital || !service ||
          typeof fee !== 'number' || typeof deduction !== 'number' ||
          !Number.isFinite(fee) || !Number.isFinite(deduction) || fee < 0 || deduction < 0) {
        return json({error:'Invalid value in row ' + (i+1)});
      }
      data.push({month,hospital,service,fee,deduction});
    }
    return json({updatedAt:new Date().toISOString(), data});
  } catch (err) {
    return json({error:'Unable to read spreadsheet'});
  }
}

function json(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
