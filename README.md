# MEDIVEST Dashboard starter

This uses your specified Google spreadsheet and Sheet1, with columns Month, Hospital, Service, Fee_RM, Deduction_RM. No private API key or source data is bundled.

1. Open the Google Sheet. Extensions > Apps Script. Copy the full contents of google-apps-script/Code.gs into the editor. Save.
2. Project Settings > Script Properties > add API_KEY with a strong randomly generated secret. Do not share it.
3. Deploy > New deployment > Web app. Execute as Me; allow Anyone only if policy and data approval permit; otherwise stop and use an organisation-approved authentication design. Copy /exec URL. Opening the URL shows only a health message.
4. Upload this project's contents to a private GitHub repository, keeping folders intact. Netlify uses public/ and netlify/functions/.
5. Import the GitHub repository in Netlify. Before supplying real data, configure authorised visitor access protection and verify both /api/data and /.netlify/functions/data are protected. URL knowledge is not authentication.
6. Netlify Project configuration > Environment variables: GOOGLE_SCRIPT_URL = copied /exec deployment URL; API_KEY = same secret. Server-side Functions scope where supported.
7. Deploy/redeploy. Open site and use Refresh Data. Edit only the spreadsheet to change records. Do not change column order or headers. Month must display YYYY-MM and fees/deductions must be numeric.
8. If Apps Script logic changes, Deploy > Manage deployments > Edit > New version > Deploy.
9. No viewer authentication is implemented in this starter. Do not connect confidential data until verified access control covers the site and APIs. For production ask IT/security to approve architecture.

Deduction percentage = sum of deduction RM / sum of fee RM × 100; not the simple average of row percentages.
