# FuelLog — Fuel & Consumption Tracker

An offline-first Progressive Web App (PWA) designed with a clean, Apple iOS minimalist style to track your fuel fill-ups, odometer mileage, consumption (`L/100km`), and fuel costs on iPhone and the web.

**Live App:** [https://kobuxalex.github.io/fuel-calculator/](https://kobuxalex.github.io/fuel-calculator/)

---

## Features

- **Minimalist Apple iOS Design**
  - Clean inset-grouped lists, frosted 4-tab navigation bar (`Home`, `Fill-Up`, `History`, `Settings`), and generous iPhone Liquid Glass top safe-area padding.
  - Supports **Auto**, **Light**, and **Dark (OLED)** appearance modes.
- **Bilingual (English & Greek)**
  - Defaults to **English** and lets you switch instantly between **English** and **Ελληνικά** in **Settings**.
- **Fast 1-Screen Fill-Up Entry**
  - All fields visible at a glance: **Amount (€)**, **Liters (L)**, live **€/L** calculation (with two-way price/liter entry), **Gas Station** quick chips, **Odometer (`km`) / Trip** mode, **Regular / Super** fuel grade tailored to your selected car, **Full Tank** switch, **Date**, and **Notes**.
- **Built-In Car Catalog (49 Brands A–Z)**
  - Browse 49 car brands alphabetically with brand logos/monograms, or search dynamically with multi-token, fuzzy, and phonetic matching across makes, models, years, and engines (Petrol, Hybrid, Diesel, LPG).
  - Automatically loads car photos from Wikipedia when online (with offline SVG silhouettes fallback), plus support for **uploading your own car photo** or entering a custom vehicle manually.
- **Odometer Camera OCR**
  - Capture or upload a photo of your dashboard odometer, adjust the interactive crop box, choose **Auto / Light-digits / Dark-digits** polarity, and scan the reading offline with Tesseract.js and Otsu adaptive thresholding.
- **Stats, Charts & Station Comparison**
  - Zero-dependency SVG charts for **Consumption (`L/100km`)**, **Fuel Price (`€/L`)**, and **Monthly Spend (€)**.
  - Filterable fill-up history with gas station price comparison.
- **100% Private & Offline-First**
  - Works without a backend server: all data stays locally on your device using `IndexedDB` (with `localStorage` fallback) and Service Worker offline caching.
  - Export your logbook to **Excel-compatible CSV** (with UTF-8 BOM) or create/restore full **JSON backups** in **Settings**.

---

## Install on iPhone (Safari)

1. Open [https://kobuxalex.github.io/fuel-calculator/](https://kobuxalex.github.io/fuel-calculator/) in **Safari**.
2. Tap the **Share** button.
3. Select **Add to Home Screen** (`Προσθήκη στην Οθόνη Αφετηρίας`).
4. Launch **FuelLog** directly from your home screen—even without internet access.

---

## Project Structure

- `index.html` — App shell, views (`Home`, `Fill-Up`, `History`, `Settings`), and modals
- `styles.css` — Apple iOS Light & Dark OLED themes, safe-area layout, and components
- `js/i18n.js` — English (`en`) and Greek (`el`) translations
- `js/app.js` — UI state, event handlers, vehicle modal, and fill-up workflow
- `js/db.js` — `IndexedDB` + `localStorage` persistence, CSV export, and JSON backup/restore
- `js/calc.js` — Consumption (`L/100km`), cost, and station statistics calculations
- `js/charts.js` — Lightweight SVG line and bar chart renderers
- `js/cars-db.js` — 49-brand vehicle database, dynamic search, and Wikipedia/SVG vehicle artwork
- `js/ocr.js` — Camera/photo preprocessing, Otsu thresholding, and Tesseract.js odometer OCR
- `sw.js` & `manifest.webmanifest` — PWA installation and offline caching
