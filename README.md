# Dilawar Export Company (`dilawarmarine.com`)

Pure static **HTML5 / CSS3 / Vanilla JS** website for **DILAWAR EXPORT COMPANY** (ISO 9001:2015 Certified, Alang & Bhavnagar, Gujarat, India) — zero build step required.

## Structure
- `index.html` — Homepage
- `avr/index.html` — Automatic Voltage Regulators (TAIYO AVR 61A, Avitron AVR, DVR Basic)
- `relay/index.html` — Protection Relays (Basler BE1-851, GE 489)
- `control-module/index.html` — Control & Boiler Modules (8 tested units)
- `plc-controller-module/index.html` — Danfoss ADAP-KOOL AK-PC 551 PLC
- `contact-us/index.html` — Direct Contacts, Quote Form & Map Facade
- `css/style.css` — Brand palette (`#0066ad`, `#0077c8`, `#1a2b88`, `#00b4f0`, `#07162c`) + responsive layout
- `js/config.js` — Single source of truth for phones, emails, WhatsApp, social links, Google Sheet webhook, and optional Web3Forms key
- `js/app.js` — Sticky header, hover-safe dropdown, smooth scroll without `#hash`, scroll-to-top, quote validation + Google Sheet logging + WhatsApp new-tab open, map facade
- `google-apps-script.gs` — Google Sheets Apps Script to log every enquiry automatically
- `downloads/Dilawar-Export-Company-Brochure.pdf` — Self-hosted 9-page company brochure
- `_headers`, `_redirects`, `robots.txt`, `sitemap.xml`, `site.webmanifest`, `og-image.jpg`

## Local Preview
Serve the root folder with any static HTTP server:
```bash
npx serve .
```

## Quote Form Setup (Google Sheet + WhatsApp + Optional Email)
1. **Google Sheet Logging (Active)**: Every enquiry posts to `sheetsWebhookUrl` in `js/config.js` (powered by `google-apps-script.gs`) *before/as* WhatsApp opens in a new tab—so enquiries are captured even if a visitor closes WhatsApp without hitting Send.
2. **Optional Email Backup (Web3Forms)**: Create a free key at [web3forms.com](https://web3forms.com) using `sales@dilawarmarine.com` and paste it into `web3formsKey` in `js/config.js`.

## Updating Contact & Social Links
Edit `js/config.js` (`window.DILAWAR_CONFIG.socials`, `phones`, `emails`, `whatsappBase`). Social icons render only when their `url` is non-empty.

## Deploying to Netlify (`https://dilawarmarine-web.netlify.app/`)
1. Push this repository to GitHub (`https://github.com/bhavya-space/dilawarmarine.git`).
2. In **Netlify Dashboard -> Add new site -> Import an existing project -> GitHub**:
   - Select `bhavya-space/dilawarmarine`
   - **Build command**: *(leave blank)*
   - **Publish directory**: `.` *(configured automatically via `netlify.toml`)*
3. Set site name to `dilawarmarine-web` (`https://dilawarmarine-web.netlify.app/`). Netlify automatically applies `_headers` and `_redirects`.
