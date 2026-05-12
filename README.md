# Google Sheets Input Form

A simple static web form that posts user input to a Google Apps Script Web App, which can then save the data into Google Sheets.

## Files

- `index.html` - Form markup
- `style.css` - Clean mobile-friendly styling
- `script.js` - Client-side submit logic
- `README.md` - Project notes

## Form Fields

The form sends this JSON payload:

```json
{
  "submittedBy": "Submitted By value",
  "jobProject": "Job / Project value",
  "inputType": "Input Type value",
  "inputText": "Input Text value"
}
```

## Apps Script URL

The form posts to:

```text
https://script.google.com/macros/s/AKfycbyHpKBxDpvLKrvkfUP55It5-ETT64LAu5_RGpi4BTMVF887fBglfZk9Ly2uS8bBMKk/exec
```

## Run Locally

Open `index.html` directly in your browser.

No backend server and no Node.js are required.

## Deploy With GitHub Pages

1. Push these files to a GitHub repository.
2. Open the repository settings in GitHub.
3. Go to **Pages**.
4. Choose the branch that contains these files.
5. Save the Pages setting and open the generated GitHub Pages URL.

## Google Apps Script Note

Your Apps Script Web App should accept POST requests and parse the incoming JSON body. A typical Apps Script handler reads `e.postData.contents`, parses it with `JSON.parse`, and appends the values to the sheet.
