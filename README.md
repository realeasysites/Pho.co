# Pho Co. Variety (Westbrook, ME)

Website for Pho Co. Variety, 158 Spring Street, Westbrook, ME 04092 · (207) 409-5822.
Built by Real Easy Sites.

- Online ordering runs on their existing **Clover** page. Every "Order Online" button links there.
- The catering / large-order form saves to SQLite and shows up in the admin dashboard at `/admin`.

## Run locally

```bash
npm install
ADMIN_PASSWORD=choose-one npm start
# http://localhost:3000   admin: http://localhost:3000/admin
```

## Deploy on Render (Web Service)

- Build command: `npm install`
- Start command: `npm start`
- Node 20 is pinned (`.node-version` + `engines`) because better-sqlite3 has no prebuilt binary for newer Node.
- Add a persistent disk and set `DATA_DIR` to its mount path (for example `/var/data`), or inquiries reset on each deploy.

### Environment variables

| Variable | Purpose |
| --- | --- |
| `ADMIN_PASSWORD` | Dashboard password. The login is disabled until this is set. |
| `SESSION_SECRET` | Optional. Signs the admin session cookie. |
| `NOTIFY_EMAIL` | Inbox that gets an email for each new inquiry. |
| `SMTP_USER` / `SMTP_PASS` | Gmail address + app password used to send those emails. |
| `SMTP_HOST` / `SMTP_PORT` | Optional. Default `smtp.gmail.com` / `465`. |
| `DATA_DIR` | Optional. Where the SQLite file lives. |

## Photos (`public/images/`)

All slots are filled with the restaurant's own photos from their Facebook page: `logo.png`, `hero.jpg`, `pho.jpg`, `banh-mi.jpg`, `bubble-tea.jpg`, `about.jpg` (storefront), plus 16 square shots in `gallery/`. To swap one, replace the file with the same name. To add a gallery photo, drop an 800x800 JPG in `gallery/` and copy one `<figure>` line in the gallery section of `index.html`.

## Closed-today switch

Top of the dashboard (`/admin`). Flip it on and a red "Closed today" banner shows across the top of the site, and the open/closed badge switches to "Closed today". The owner can edit the message (e.g. "Closing at 3pm today").
- **Just today** turns itself back off after midnight (Westbrook time), so a forgotten switch never hides the shop the next day.
- **Until I turn it back off** for longer closures (vacation, surgery, holidays).
- Public read: `GET /api/status`. Changes need the admin login.
- Stored in SQLite, so it needs the paid plan + disk below. On the free plan the instance wipes its files when it sleeps, which would quietly reset the switch to open.

## Before launch

- [ ] Confirm hours. Facebook lists Tue–Sat 10am–7pm, but that listing was last updated about 3 years ago.
- [ ] Move to Render Starter + 1 GB disk at `/var/data`, set `DATA_DIR=/var/data` (needed for the closed switch and catering requests to stick)
- [ ] Set `ADMIN_PASSWORD`, `NOTIFY_EMAIL` and the SMTP variables in Render
- [ ] Once the domain is live, change the `og:image` / `twitter:image` tags in `index.html` to the full URL (e.g. `https://theirdomain.com/images/logo.png`) so Facebook and text previews pick up the logo
- [ ] Menu items come from their 2021 Facebook menu. Prices are left off on purpose and point to Clover; check with the owner for any dishes that were added or dropped.
