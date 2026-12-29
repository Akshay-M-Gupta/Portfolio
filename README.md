# Akshay Gupta — Developer Portfolio

![React](https://img.shields.io/badge/React-19-blue) ![JavaScript](https://img.shields.io/badge/JavaScript-ES2024-f7df1e) ![Tailwind](https://img.shields.io/badge/Tailwind%20CSS-4-indigo) ![Vite](https://img.shields.io/badge/Vite-6-646cff)

**Live Website (Render):** [https://portfolio-akshay-y4i6.onrender.com/](https://portfolio-akshay-y4i6.onrender.com/)  
**GitHub Repository:** [Akshay-M-Gupta/Portfolio](https://github.com/Akshay-M-Gupta/Portfolio)

Personal developer portfolio for **Akshay Gupta** — B.Tech Computer Engineering student at Silver Oak University (`2023 – 2027`, CGPA `8.42`) and full-stack developer. Built with **React 19, JavaScript, Vite, and Tailwind CSS 4**, featuring Light & Dark theme switching, category-filterable project cards with expandable architecture/dataset notes, internship timeline, technical skills grid, education & NPTEL certification, downloadable PDF resume (`/resume.pdf`), and a Netlify contact form.

---

## Featured Projects Updated

1. **MediSlot: Smart Appointment Scheduling & No-Show Risk** — [Live](https://medislot-akshay.onrender.com/) · [GitHub](https://github.com/Akshay-M-Gupta/MediSlot-A-smart-appointment-scheduling-and-no-show-awareness.)  
   Flask + SQLite transactional booking platform (`Patient` / `Doctor` / `Admin` portals, double-booking prevention, waitlist, simulated reminders, PDF/CSV reports, isolated Try Live Demo) with Random Forest (balanced) trained on `2,000` curated patient-unique records from Kaggle/OpenML Vitória Medical Appointment No-Shows (`CC BY-NC-SA 4.0`, Test ROC-AUC `0.723`).

2. **PhishGuard: Hybrid Phishing Detection & TLS Security Analyzer** — [Live](https://phishguard-akshay.onrender.com/) · [GitHub](https://github.com/Akshay-M-Gupta/PhishGuard-Smart-phishing-link-detection-and-risk-awareness.)  
   Django hybrid analyzer combining Random Forest (trained on `2,000` domain-unique URLs from UCI PhiUSIIL, `CC BY 4.0`, Test Accuracy `0.818`, F1 `0.782`, ROC-AUC `0.844`) with insecure HTTP warning, live SSL/TLS certificate validation, lookalike detection, RDAP, SSRF/DNS-rebinding protection, non-clickable URL display, and PDF/CSV reports.

3. **FoodWise: Food Demand Forecasting & Waste Management** — [Live](https://foodwise-demand-planner.onrender.com/) · [GitHub](https://github.com/Akshay-M-Gupta/-Food-Demand-Prediction-and-Waste-Management-)  
   Django canteen operations and demand forecasting system trained chronologically on `2,030` real-world weekly order records (`ODbL`, Gradient Boosting Test MAE `133.10`, R² `0.898`), paired with recipe-based ingredient planning, negative-stock constraints, leftover vs. confirmed waste cost tracking, and PDF/CSV exports.

---

## Live Screenshots
![Featured Projects with Live Previews](docs/screenshots/03-featured-projects.png)
![Portfolio Mobile View](docs/screenshots/06-mobile-hero.png)

---

## Tech Stack
- **Frontend:** React 19, JavaScript, Vite 6, Tailwind CSS 4, Lucide React
- **Hosting:** Render (`https://portfolio-akshay-y4i6.onrender.com/`, `npm run build` publishing `dist/`)

## Run Locally & Build
```bash
git clone https://github.com/Akshay-M-Gupta/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Production build:
```bash
npm run build
```
