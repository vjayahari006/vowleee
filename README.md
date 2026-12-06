# VOWLEE — Premium Responsive Celebration Website

All files are in one folder. No nested folders are required.

## Files
- `index.html` — Vowlee website and booking/enquiry flow
- `styles.css` — responsive premium sage / warm ivory / champagne theme
- `app.js` — navigation, validation, photo previews, share sheet and WhatsApp links
- `logo.png` — Vowlee logo
- `web1.html` — Tamil wedding demo (primary demo)
- `web2.html` — The Ever After wedding demo
- `web3.html` — Tamil wedding surprise demo

## Demo behaviour
Selecting an occasion opens a confirmation. Choosing “Yes, show me a demo” embeds the full `web1.html` demo inside a preview window. The preview has “Back to VOWLEE”, a close button, “Open in new tab”, and “Continue with this occasion”. The demo HTML pages also have a fixed “Back to VOWLEE” button.

The design selection page links to all three demos.

## Run locally
Run `python -m http.server 8000` from this folder, then open `http://localhost:8000`.

## WhatsApp contacts
- +91 70922 10880
- +91 86107 04653

Enquiry buttons open the matching WhatsApp chat with the customer details prefilled. The photo-share buttons use the browser/device share sheet when supported. The customer must choose WhatsApp and the recipient, then press Send. A normal WhatsApp link cannot preselect a recipient and attach photos at the same time.

## Important backend limitation
This is a static GitHub Pages website. Photo files are selected and previewed in the browser; they are not uploaded to a server or permanently stored. Automatic delivery/storage requires a secure backend and storage provider (for example Supabase or Firebase). Do not put secret API keys in `app.js`.

## Before publishing
- Confirm sample prices in `index.html`.
- Test photo sharing on an Android/iPhone device over HTTPS.
- Replace demo HTML only if you want different demo designs; keep filenames unchanged.
