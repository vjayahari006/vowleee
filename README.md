# VOWLEE — Responsive Git-ready website

All website files are in this one folder (no subfolders).

## Files
- `index.html` — website screens
- `styles.css` — responsive styling
- `app.js` — navigation, validation, photo preview and WhatsApp actions
- `logo.png` — Vowlee logo
- `web3.html`, `web2.html`, `webpage 1.html` — replace these demo placeholders with your actual demo HTML files

## Run locally
From this folder run `python -m http.server 8000` and open `http://localhost:8000`.

## WhatsApp contacts
- +91 70922 10880
- +91 86107 04653

The direct WhatsApp buttons open the correct chat with enquiry details prefilled. Photo-share buttons use the device share sheet when file sharing is supported. Choose WhatsApp and the intended contact, then press Send. A normal `wa.me` link cannot both preselect a recipient and attach photos. If file sharing is unsupported, the chat opens and photos must be attached manually.

## Photo/backend limitation
Photos are previewed locally in the visitor's browser. This static website does not upload files or store enquiries. To receive photos and enquiry records automatically, connect secure backend/storage (such as Supabase or Firebase). Never put private API keys in browser JavaScript.

## Before publishing
- Replace the three demo placeholders with your actual demo HTML contents, preserving filenames.
- Confirm the sample prices in `index.html` and change them to your real prices.
- Test the share sheet on the actual Android/iPhone browser.
