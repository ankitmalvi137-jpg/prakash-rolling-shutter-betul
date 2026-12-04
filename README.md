# Prakash Rolling Shutter — Betul

A responsive, GitHub Pages-ready business website for an iron fabrication workshop.

## Features
- Hindi + English business landing page
- Services: rolling shutters, iron gates, grills, jali, doors, windows, stairs/steps, railings and custom fabrication
- Quote form that opens a WhatsApp enquiry
- Floating WhatsApp enquiry shortcut visible on every page section
- Dedicated order form with product, size, quantity, location and details
- Customer Help section with FAQs and WhatsApp help link
- Top navigation links for Order and Help
- Built-in basic command editor (Edit Website button)
- Responsive mobile layout
- No build tools or dependencies required

## Before publishing
1. Open `script.js`.
2. WhatsApp number is set to `919244689479` (+91 92446 89479). Update `BUSINESS_PHONE` in `script.js` if it changes.
3. Shop address is set to Political College Road, Sonaghati, Betul, Madhya Pradesh. Update it in `index.html` if it changes.
4. Replace the demo/illustrative styling with actual workshop photos when available.

## Publish on GitHub Pages
1. Create a new GitHub repository, e.g. `prakash-rolling-shutter-betul`.
2. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then Save.
6. Wait for GitHub Pages to publish your site. The public URL will appear in the Pages settings.

## Command editor
Click **Edit Website** on the page. Supported commands:
- `name: Prakash Iron Works`
- `heading: Betul ka bharosemand fabrication`
- `tagline: Apni manufacturing, sahi rate`
- `phone: 919876543210`
- `color: blue` (also `orange` or `red`)
- `reset`

**Important:** The editor is a simple local command editor, not an AI assistant. Changes are saved in the current browser using localStorage. To make changes visible to all visitors, update the source files and publish them again on GitHub. The WhatsApp enquiry form requires a real phone number in `BUSINESS_PHONE`.


## How enquiries work
Visitors can tap the floating WhatsApp enquiry button or fill in the enquiry form. This opens WhatsApp with a pre-filled message addressed to the business number. The visitor must press **Send** in WhatsApp to submit the enquiry. A website visit by itself cannot create or send an enquiry without the visitor's consent.


## Order and help workflow
The Order form gathers customer details and opens WhatsApp with a pre-filled order request to `+91 92446 89479`. The customer must press Send in WhatsApp. The business must then confirm measurements, final price, delivery/installation, and accept the order. This static GitHub Pages website does not store orders in a private admin dashboard or automatically confirm payment/orders. For server-side order records, automated notifications, payment, and admin order management, connect a backend/database and payment provider.
