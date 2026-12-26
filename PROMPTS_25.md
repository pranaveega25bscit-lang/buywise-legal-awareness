# BUYWISE - 25 Development Prompts (PROMPTS_25.md)

This document contains 25 prompts that can be used to build and improve the BUYWISE application step by step.

## 1. Project Setup
"Create a responsive web project named BUYWISE – Legal Awareness for Online Shopping with a professional blue-and-white theme, dashboard layout, and mobile-friendly navigation. Generate index.html, style.css, and app.js in the current folder."

## 2. Dashboard UI
"Design a modern dashboard for BUYWISE with a sidebar, top bar, welcome banner, statistic cards, recent records table, and learning progress snapshot. Use clean cards, icons, and accessible colors."

## 3. Shopping Records Feature
"Implement a Shopping Records module with add/edit/delete functionality. Fields: product name, order ID, seller name, purchase date, product price, order status, and notes. Include form validation and localStorage persistence."

## 4. Complaint Tracker Feature
"Implement a Complaint Tracker module to register and track complaints (wrong product, damaged product, refund problem, delivery problem, payment issue). Include priority, status, search, filters, edit/delete, and persistence."

## 5. Legal Awareness Guide
"Create a Legal Awareness Guide section with educational content on Indian consumer rights, online shopping safety, refund/return policies, seller responsibilities, and evidence collection. Show topics in a list-detail layout."

## 6. Legal Next Steps
"Create a Legal Next Steps page with step-by-step consumer guidance, evidence collection instructions, escalation flow, and official Indian consumer complaint resources. Clearly label content as educational information, not legal advice."

## 7. Learning Progress
"Implement a Learning Progress module with checklist topics, completed/pending states, progress percentage, progress ring/bar, and automatic saving in localStorage."

## 8. Global Search
"Add a global search bar that searches shopping records, complaints, and legal guide topics, then navigates the user to the relevant section/result."

## 9. Notifications & Validation
"Add inline form validation, success/error/warning toast notifications, and confirmation dialogs for delete/reset actions across the BUYWISE app."

## 10. Local Storage & Data Model
"Design a simple localStorage data model for BUYWISE that stores shopping records, complaints, and learning progress. Include safe load/save handling and default state recovery."

## 11. CSV Export
"Add CSV export for shopping records and complaints, including proper CSV escaping and user feedback when there is no data to export."

## 12. Backup & Restore
"Add JSON backup download and restore upload for all BUYWISE data. Validate backup format and confirm before overwriting existing data."

## 13. Responsive Design
"Make BUYWISE fully responsive for desktop, tablet, and mobile screens. Ensure touch-friendly buttons, readable tables, and a collapsible mobile sidebar."

## 14. PWA Manifest
"Create a PWA manifest for BUYWISE with app name, icons, theme colors, standalone display mode, and shortcuts for adding records and complaints."

## 15. Service Worker
"Create a service worker for BUYWISE that caches the app shell for offline use and uses a safe strategy for navigation and static assets."

## 16. Localhost Start Scripts
"Create start.bat for Windows and start.sh for Linux/macOS that start a local server on port 8000 and open http://localhost:8000 automatically. Keep the server running until closed."

## 17. Node Static Server
"Create a small Node.js static server (server.js) to serve the BUYWISE app on localhost with correct MIME types and a safe file path resolver."

## 18. Capacitor Setup
"Configure Capacitor for BUYWISE with appId com.buywise.legalawareness, appName BUYWISE, webDir www, and Android HTTPS scheme settings."

## 19. Android Project Generation
"Generate the Android Capacitor project, sync web assets into the Android app, and document the exact commands for building an APK with Android Studio/Gradle."

## 20. Icons & Branding
"Create BUYWISE app icons (SVG/PNG) and apply consistent branding across the web UI, favicon, PWA manifest, and Android app assets."

## 21. Accessibility & UX Polish
"Improve BUYWISE accessibility and UX: semantic labels, keyboard-friendly modals, visible focus states, clear empty states, and readable contrast."

## 22. Data Safety & Privacy
"Review BUYWISE for privacy and safety. Ensure no passwords/OTPs/payment credentials are stored, add clear disclaimers, and document local-only data storage."

## 23. Testing & Bug Fixing
"Test all BUYWISE features (records CRUD, complaints CRUD, guide, next steps, progress, search, exports, backup/restore, responsiveness, PWA). Fix bugs and report any environment-limited checks."

## 24. Documentation
"Write a detailed README.md for BUYWISE with setup, localhost run, Wi-Fi mobile access, HTTPS hosting guidance, PWA usage, Android APK build steps, testing checklist, and limitations."

## 25. Final QA & Delivery Checklist
"Perform a final QA pass on BUYWISE and produce a checklist of completed features, files created, tests performed, and remaining build/deployment requirements. Do not claim unfinished builds as completed."
