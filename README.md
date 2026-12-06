# VOWLEE — Premium Celebration Website

All files are in one flat folder for GitHub Pages.

## Files
- `index.html` — main booking journey
- `styles.css` — premium forest-green, champagne-gold theme and responsive layout
- `app.js` — navigation, demo routing, photo selection, form validation and sharing
- `logo.png` — Vowlee brand logo
- `web1.html` — Tamil Wedding sample
- `web2.html` — The Ever After sample
- `web3.html` — Tamil Wedding Surprise sample

## Demo routing
After choosing an occasion and selecting Yes, show me a demo, the site opens the closest available sample: Wedding → web1, Proposal → web3, Memories/Anniversary → web2, Birthday → web3 sample. All demos include a Back to VOWLEE control. These are wedding-themed samples, not fully separate birthday/anniversary templates.

## WhatsApp contacts
- +91 70922 10880
- +91 86107 04653

The two detail buttons open the corresponding WhatsApp chat with the enquiry text prefilled. The Share photos + order details button uses the device Web Share sheet on supported secure mobile browsers. The customer must choose WhatsApp, choose a recipient, and press Send. Repeat for the other number if both should receive it. A website cannot silently send WhatsApp messages or force a recipient selection through a normal wa.me link.

## Photo storage limitation
Photos are previewed locally and can be shared from supported mobile browsers. This static GitHub Pages site does not upload or permanently store customer photos. Automatic storage and delivery links require a backend/storage service such as Supabase or Firebase and configured credentials.

## Pricing
Packages are presented as custom-quote options because Vowlee's actual prices have not been supplied. Update package descriptions or prices in `index.html` when confirmed.

## Run locally
Run `python -m http.server 8000` in this folder and open `http://localhost:8000`.
