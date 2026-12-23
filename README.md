# Akshay Gupta — Developer Portfolio

![React](https://img.shields.io/badge/React-19-blue) ![JavaScript](https://img.shields.io/badge/JavaScript-ES2024-f7df1e) ![Tailwind](https://img.shields.io/badge/Tailwind%20CSS-4-indigo) ![Vite](https://img.shields.io/badge/Vite-6-646cff)

**Live Site (Render):** [https://portfolio-akshay-y4i6.onrender.com/](https://portfolio-akshay-y4i6.onrender.com/) · **Netlify:** [https://portfolioakshaygupta.netlify.app/](https://portfolioakshaygupta.netlify.app/) · **GitHub:** [Akshay-M-Gupta/Portfolio](https://github.com/Akshay-M-Gupta/Portfolio)

Personal developer portfolio for **Akshay Gupta** — B.Tech Computer Engineering student at Silver Oak University (`2023 – 2027`, CGPA `8.42`) and full-stack MERN developer. Built purely with **React, JavaScript, and Tailwind CSS** (zero TypeScript), featuring Light & Dark theme switching, category-filterable project cards, internship timeline, technical skills grid, education & NPTEL certification, downloadable PDF resume, and a Netlify-ready contact form.

---

## Step-by-Step Sequential Walkthrough & Live Outputs

### Step 1 — Hero & Availability Overview (Light Mode)

Clean Light theme (`#f8fafc` background, `#ffffff` elevated surfaces, `Plus Jakarta Sans` + `Inter` + `JetBrains Mono` typography), emerald availability indicator, quick CTA buttons, and downloadable resume (`/resume.pdf`).

![Portfolio Hero Light Mode](docs/screenshots/01-hero-light.png)

---

### Step 2 — Instant Dark Mode

One-click header toggle transitions the entire site to midnight-navy Dark Mode (`#090d16` background, `#111827` cards) persisted in `localStorage` with zero flicker on load.

![Portfolio Hero Dark Mode](docs/screenshots/02-hero-dark.png)

---

### Step 3 — Featured Projects (`All` / `Full-Stack` / `AI` / `ML & Python` / `Frontend / UI`)

Interactive project showcase featuring all 8 GitHub repositories (**BloodConnect**, **AI Habit Tracker**, **FacultyPulse**, **MediSlot**, **PhishGuard**, **Food Demand Prediction & Waste Management**, **React Quiz App**, and **UI/UX Wireframes & System Design Diagrams**) with category filters, expandable Architecture Notes, tech stack chips, live Render/Vercel demo links (`BloodConnect`, `AI Habit Tracker`, `FacultyPulse`, `MediSlot`, `PhishGuard`, `FoodWise`, `React Quiz App`), and GitHub Source Code links.

![Featured Projects Section](docs/screenshots/03-featured-projects.png)

---

### Step 4 — Education & NPTEL Certification

Displays B.Tech Computer Engineering (`2023 – 2027`, Silver Oak University, CGPA `8.42`) alongside verified NPTEL certification (`Introduction to Algorithms and Analysis`).

![Education and Certification Section](docs/screenshots/04-education.png)

---

### Step 5 — Recruiter Contact & Footer

One-click clipboard copy for Email, Phone, and Location, developer profile links (LinkedIn & GitHub), validated Netlify contact form, and clean footer with back-to-top anchor.

![Recruiter Contact and Footer](docs/screenshots/05-contact-footer.png)

---

## Tech Stack

- **Frontend:** React 19, JavaScript (`.js` / `.jsx`), Vite
- **Styling:** Tailwind CSS 4, custom CSS theme variables (`[data-theme="light" | "dark"]`)
- **Icons & Fonts:** Lucide React, Google Fonts (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`)
- **Hosting:** Netlify (`netlify.toml` publishing `dist/`)

## Run Locally

```bash
git clone https://github.com/Akshay-M-Gupta/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Open `http://localhost:5173`.

### Production Build

```bash
npm run build
```

`npm run build` outputs the production static bundle to `dist/`.
