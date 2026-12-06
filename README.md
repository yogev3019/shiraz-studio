# Shiraz Studio

Phone app for **Shiraz (Nails & Beauty)**. It turns photos and videos into branded Instagram stories and posts in her Olive & Gold colors (she can drag and resize the logo and the text in every design), and builds a price list, promotions, shade of the week, client reviews, tips and open slots from her own services, prices, days and hours. It also keeps her client list and calendar, with WhatsApp reminders.

- Static web app (HTML, CSS, JS). No server, no accounts, no tracking.
- Everything Shiraz enters (services, prices, clients, calendar) stays on her phone, in the browser's local storage. Backup and restore use a file she keeps.
- Installable to the home screen, and works offline (service worker).
- Fonts: Frank Ruhl Libre and Josefin Sans (SIL Open Font License; licenses in `fonts/`). The logo files are cut out of the logo file she supplied (not redrawn).
- Shared Studio core (`js/render.js`, `js/app.js`, `js/video.js`) comes from `Desktop/STUDIO_CORE`: edit it there and run `node STUDIO_CORE/sync.js`.

Live: https://yogev3019.github.io/shiraz-studio/ (GitHub Pages from `main`). Based on AK Studio. Release: bump `VERSION` in `sw.js`, then push to `main`.
