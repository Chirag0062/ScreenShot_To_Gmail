# ScreenShot_To_Gmail
📊 Google Sheets Chart to Gmail Automation
This project automates the process of capturing a chart from a Google Sheet and creating a Gmail draft with the chart image attached — using Google Apps Script.
It is built for Google Workspace users to simplify data reporting and sharing via email.

🧰 Tech Stack

- Google Sheets
- Google Apps Script (JavaScript-based)
- Gmail API (via GmailApp service)
- Google Workspace environment

🧠 Notes
Works only with charts created inside Google Sheets.
If you have multiple charts, the script exports the first chart by default.
You can modify the index in the code to select a different chart.
The script can be customized to save the chart image to Google Drive or email multiple recipients.

🧩 Features
1) Automatically exports a chart from Google Sheets as a PNG image
2) Creates a Gmail draft with the chart attached
3) Option to send the email directly or just save as a draft
4) Works with any active sheet (no need to manually type sheet name)
5) Can be extended to handle multiple charts or save to Google Drive

⚙️ Setup Instructions
1️⃣ Prepare Your Sheet
2️⃣ Open the Script Editor
- In the Sheet, click Extensions → Apps Script.
- Delete any existing code.
- Paste the script from this repository.

3️⃣ Save & Authorize
1) Click 💾 Save and name the project (e.g., ChartToGmail).
2) In the dropdown, select sendChartScreenshot and click ▶ Run.
3) Grant permissions → choose your Google account → Allow access.

4️⃣ Add a Button in Sheet
1) Go back to your Sheet → Insert → Drawing → create a button shape (e.g., “Send Chart”).
2) Click on the drawing → three dots → Assign script.
3) Type:  sendChartScreenshot
4) Now click the button → it will:
   Export the chart as an image
   Create a Gmail draft with that chart attached

5️⃣ Verify in Gmail
Open Gmail → Drafts
You’ll see a draft email with:
Subject: Chart Screenshot
Attachment: chart.png
