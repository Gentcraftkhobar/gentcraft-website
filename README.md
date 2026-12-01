# Gent Craft Salon — gentcraft.site (free website)

A static website: no server, no database, free hosting. Customers choose a service, barber, date and time; the booking is sent to the salon's WhatsApp.

## Files you will edit
| File | What's in it |
|---|---|
| `js/data.js` | **Phone, WhatsApp, Instagram, address, map, hours, email, services & prices, barbers & schedules, offers, gallery photos** |
| `js/i18n.js` | All other English / Arabic text and the customer reviews |
| `img/` | Put your own photos here, then refer to them in `data.js` as `'img/photo-name.jpg'` |

> **Before going live:** set the real WhatsApp number in `js/data.js` (`whatsapp: '9665XXXXXXXX'`: digits only, with 966), and replace the sample reviews and figures (4.9 rating, 860+ reviews, 25K clients, 12 years) with real ones.

## Free hosting: GitHub Pages + GoDaddy

**1. GitHub (free)**
1. Create an account at github.com.
2. Click **New repository**, name it `gentcraft-website`, set it to **Public**, and create it.
3. Click **uploading an existing file**, then drag in **everything inside this folder** (index.html, css, js, img, CNAME and so on), and click **Commit changes**.
4. Go to **Settings › Pages**, set Source to **Deploy from a branch**, Branch **main**, folder **/ (root)**, and click Save.
5. Under **Custom domain**, enter `gentcraft.site` and click Save.

**2. GoDaddy DNS** (My Products › gentcraft.site › DNS)
- Edit or replace the existing **A** record for `@`, and add more so there are four **A** records for `@`:
  `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- **CNAME** `www` → `YOUR-GITHUB-USERNAME.github.io`
- Delete any GoDaddy "Parked"/forwarding record for `@`.
- **Do not change the MX / TXT records**: they run info@gentcraft.site.

**3. HTTPS**
After the DNS updates (from minutes up to 24 hours), go back to GitHub › Settings › Pages and tick **Enforce HTTPS**.

## Updating the site later
Open the file on GitHub, click the ✏️ pencil, edit, and click **Commit changes**. The site updates within 1 to 2 minutes. Or send the changes to Claude and upload the new files.
