# BalansCheck

![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-f7df1e?logo=javascript&logoColor=222)
![HTML5](https://img.shields.io/badge/HTML5-markup-e34f26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-styles-1572b6?logo=css3&logoColor=white)
![Python](https://img.shields.io/badge/Python-optional%20local%20server-3776ab?logo=python&logoColor=white)

**A browser-based financial statement checker.** Upload a text-based PDF or try the built-in demo to extract key figures and validate accounting equations across reporting periods.

## Problem

Financial analysts often retype figures from PDF statements into spreadsheets before they can review or reconcile them. Manual data entry takes time and can introduce transcription errors, while inconsistencies between statement totals may go unnoticed.

## Solution

BalansCheck reads the text layer of a financial statement PDF in the browser, identifies supported financial line items in Kazakh, Russian, and English, and checks their arithmetic relationships. Results show the extracted figures and any differences, so users can review the output and edit extracted text when needed.

## Features

- **PDF text extraction:** Select or drop a PDF with a text layer; no file upload to an application server is required.
- **Eight arithmetic checks:** Validate statement relationships for the current and prior periods, including assets, liabilities, equity, profit, and cash flows.
- **KZ / RU / EN label recognition:** Match supported financial statement labels in Kazakh, Russian, and English.
- **Review and correction:** Inspect or edit extracted text before running the analysis.
- **Demo mode:** Explore the workflow without uploading a document.
- **Excel, JSON, and CSV export:** Download extracted figures and arithmetic checks for further review.
- **Privacy-conscious processing:** PDF parsing runs locally in the browser. PDF.js, SheetJS, and web fonts are loaded from CDNs.
- **Responsive interface:** Works on desktop and mobile browsers and supports light and dark themes.

> **Limitations:** Image-only or scanned PDFs need OCR, which is not currently included. Extraction depends on the PDF's text layer and supported statement labels; review the extracted values before relying on the results.

## Live Demo

**Coming soon:** `https://<your-site-name>.netlify.app` — replace this placeholder with the deployed project URL.

## Run locally

The app is static and does not require a backend or a package installation. From the project root, start a local HTTP server:

```powershell
py -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser. Click **Demo** to try sample data, or choose a text-based financial statement PDF. Stop the server with `Ctrl+C`.

Python is used here only to serve the static files locally; it is not an application backend dependency. The app loads PDF.js, SheetJS, and web fonts from CDNs, so an internet connection is needed for those assets.

## Deploy to Netlify

BalansCheck is a static site: its entry point, `index.html`, is in the repository root. No Python backend, `requirements.txt`, or build step is needed.

1. Push the project to the GitHub branch you want to deploy.
2. Sign in to [Netlify](https://www.netlify.com/), choose **Add new site** → **Import an existing project**, connect GitHub, and select `dianaz02/BalansCheck`.
3. Configure the build:

   | Setting | Value |
   | --- | --- |
   | Base directory | Leave blank (repository root) |
   | Build command | Leave blank (no build step) |
   | Publish directory | `.` |

4. Choose **Deploy site**. Netlify will provide a URL such as `https://<site-name>.netlify.app`. To choose a name, open **Site configuration** → **General** → **Site details** → **Change site name**; the name must be available.
5. Test the deployed page: run the demo and check the Excel, JSON, and CSV downloads. PDF.js, SheetJS, and the web fonts load from CDNs, so the browser needs an internet connection.

After GitHub is connected, Netlify automatically builds and deploys a new version whenever you push to the configured production branch. Add the generated URL to the **Live Demo** section above.

## Tests

Install the development dependency and run the Jest unit tests:

```powershell
npm install
npm test
```

The tests cover `parseAmount` formats including space-grouped tenge amounts, comma and dot decimal separators, currency prefixes, and invalid input.

## Technology

- **HTML, CSS, JavaScript:** Static, browser-based application.
- **PDF.js:** Reads text from PDF documents in the browser.
- **SheetJS:** Creates Excel workbooks in the browser.
- **Python (optional):** Can serve the static files locally with `http.server`; the app itself does not currently use a Python backend.

## Project status

The main working interface and PDF/demo analysis are implemented in `index.html`. The files under `js/` and `parser.js` are separate prototypes and are not loaded by the current interface.
