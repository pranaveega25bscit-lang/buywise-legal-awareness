# BUYWISE – Legal Awareness for Online Shopping

BUYWISE is a professional, responsive web + Android-ready application that helps users track online purchases, manage complaints, learn consumer rights, and follow practical next steps for consumer grievance resolution in India.

> **Educational use only:** BUYWISE provides general consumer-awareness information. It is **not legal advice**.

## Project Objectives
- Help users maintain clear shopping records (orders, sellers, prices, status).
- Track consumer complaints from registration to resolution.
- Improve consumer awareness about rights, refunds, safety, and seller responsibilities.
- Provide step-by-step guidance and official Indian consumer resources.
- Offer a mobile-friendly, installable PWA with local data storage and Android packaging support.

## Features (5 Main Functionalities)
1. **Shopping Records**
   - Add/edit/delete purchase records (product, order ID, seller, date, price, status, notes)
   - Search and filter by status
   - CSV export
2. **Complaint Tracker**
   - Register/edit/delete complaints (wrong/damaged product, refund, delivery, payment issues, etc.)
   - Priority and status tracking
   - Search + filter by status/type + CSV export
3. **Legal Awareness Guide**
   - Consumer rights (India), online safety, refunds/returns, seller responsibilities
   - Evidence collection and consumer protection awareness
   - "Mark as read" learning integration
4. **Legal Next Steps**
   - Step-by-step dispute-resolution guidance
   - Evidence checklist and escalation path
   - Official Indian resource links (NCH, Consumer Affairs, e-Daakhil)
   - Clear educational-vs-legal-advice disclaimer
5. **Learning Progress**
   - Checklist of topics with completed/pending states
   - Progress percentage + ring/bar visualization
   - Auto-saved progress (localStorage)

### Advanced Features
- Global search across records, complaints, and guide topics
- Form validation with inline errors
- Success/error/warning toast notifications
- Local data persistence (browser localStorage)
- CSV export (records & complaints)
- JSON backup and restore
- Dashboard statistics and recent activity
- Responsive blue/white professional UI
- PWA support (manifest + service worker, offline app-shell caching)

## Technologies Used
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **PWA:** Web App Manifest, Service Worker (offline app-shell caching)
- **Local Server:** Node.js static server (`server.js`) with Python fallback
- **Mobile Packaging:** Capacitor (Android)
- **Storage:** Browser `localStorage` (no backend)

## Project Structure
```text
buywise_app/
├── index.html
├── style.css
├── app.js
├── manifest.json
├── sw.js
├── server.js
├── start.bat
├── start.sh
├── package.json
├── package-lock.json
├── capacitor.config.json
├── README.md
├── PROMPTS_25.md
├── assets/
│   └── icons/
│       ├── icon.svg
│       ├── icon-192.png
│       └── icon-512.png
├── www/                      # Capacitor web assets (synced copy)
└── android/                  # Capacitor Android project (generated)
```

## Installation & Setup (VS Code)
1. Open the `buywise_app` folder in VS Code.
2. (Recommended) Install Node.js LTS from https://nodejs.org.
3. Open a terminal in VS Code.
4. Install dependencies (for Capacitor/Android tooling):
   ```bash
   npm install
   ```
   > The web app itself has no runtime dependency; `npm install` is needed for Capacitor/Android builds.

## Run on Localhost (Windows)
### Option A: Double-click (recommended)
- Double-click **`start.bat`**.
- It starts a local server and opens: `http://localhost:8000`
- Keep the terminal window open while using the app.

### Option B: VS Code terminal
```bash
npm start
```
Then open `http://localhost:8000`.

## Run on Linux / macOS
```bash
chmod +x start.sh
./start.sh
```
Or:
```bash
node server.js 8000
```

## Mobile Access on Same Wi-Fi (Laptop -> Phone)
1. Start the app on your laptop (`start.bat` / `npm start`).
2. Find your laptop local IP address:
   - Windows: `ipconfig` (look for IPv4 Address, e.g. `192.168.1.10`)
   - macOS/Linux: `ifconfig` or `ip addr`
3. Make sure phone and laptop are on the same Wi-Fi network.
4. On your Android phone browser, open:
   ```
   http://<YOUR_LAPTOP_IP>:8000
   ```
5. Allow the port through firewall if prompted (Windows Defender may ask).

> Note: Local network HTTP is fine for development. For real deployment, use HTTPS.

## Internet / HTTPS Hosting Instructions
This is a static app (HTML/CSS/JS). You can host it on any HTTPS static host.

### Recommended static hosting options
- **Netlify / Vercel / Cloudflare Pages / GitHub Pages**
  - Upload/deploy the project root (or the static files: `index.html`, `style.css`, `app.js`, `manifest.json`, `sw.js`, `assets/`).
  - Ensure the site is served over HTTPS (default on these platforms).

### Basic deployment steps (generic)
1. Push the project to a Git repository (optional but recommended).
2. Connect the repo to your static host.
3. Build command: *none* (static site).
4. Publish directory: project root (or `www`).
5. Confirm HTTPS is enabled and the app loads.
6. Test PWA install and offline mode on the deployed HTTPS URL.

### Important security note
- **Do not expose the development server (`node server.js` / Python http.server) directly to the public internet.**
- Use a proper static host/CDN or a production web server (Nginx/Apache) behind HTTPS.

## PWA (Installable App)
- Manifest: `manifest.json`
- Service worker: `sw.js` (caches the app shell for offline use)
- Install on Android/Chrome: open the app URL -> browser menu -> **Add to Home screen / Install app**
- Offline behavior: the app shell loads offline after first successful load; data remains in localStorage.

## Android APK (Capacitor)
This project is configured for Capacitor Android packaging.

### Configuration
- App ID: `com.buywise.legalawareness`
- App Name: `BUYWISE`
- Web directory: `www`

### Prerequisites (for building APK)
- Node.js + npm
- Android Studio
- Android SDK + Platform Tools
- JDK 17 (recommended)
- Gradle (Android Studio/Gradle wrapper)

### Sync web assets to Android
```bash
npm install
npx cap sync android
```

### Open in Android Studio
```bash
npx cap open android
```
Then in Android Studio:
- Let Gradle sync complete
- Select a device/emulator
- Build APK: **Build > Build Bundle(s) / APK(s) > Build APK(s)**

### Command-line debug APK (if Android SDK/JDK are configured)
```bash
cd android
gradlew.bat assembleDebug
```
APK output (when built successfully):
```
android/app/build/outputs/apk/debug/app-debug.apk
```

### Release APK (signed)
1. Generate a keystore (Android Studio or `keytool`).
2. Configure signing in Android Studio / Gradle.
3. Build a signed release APK/AAB.
4. Test on a real device before distribution.

## Data Storage & Privacy
- Data is stored locally in the browser using `localStorage` (records, complaints, learning progress).
- Backup/restore uses a local JSON file export/import.
- No backend server or cloud database is included.
- **Do not store passwords, OTPs, card numbers, UPI PINs, or other sensitive credentials in this app.**

## Testing Checklist (Manual)
- [ ] Dashboard stats update after adding/editing/deleting records & complaints
- [ ] Shopping Records: add, edit, delete, search, filter, CSV export
- [ ] Complaint Tracker: add, edit, delete, search, filter by status/type, CSV export
- [ ] Legal Guide: topic view, mark as read, progress updates
- [ ] Legal Next Steps: steps and resource links render correctly
- [ ] Learning Progress: checklist toggles, filters, reset progress, persistence
- [ ] Global search returns records/complaints/topics and navigates
- [ ] Form validation blocks invalid/empty required fields
- [ ] Toast notifications show for success/error/warn
- [ ] Data persists after browser refresh (localStorage)
- [ ] Backup JSON export + restore works
- [ ] Responsive layout on desktop, tablet, and mobile widths
- [ ] PWA manifest loads; service worker registers on localhost/HTTPS
- [ ] Offline app shell loads after first visit (when served over http/https)

## Limitations / Notes
- LocalStorage is device/browser-specific (clearing browser data removes local app data unless backed up).
- Service worker/PWA install requires serving over `http://localhost` or `https://` (not `file://`).
- The included legal content is general awareness for India and not legal advice.

## License
Educational/project use. Add a license if you plan to distribute.
