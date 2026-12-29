export const resumeData = {
  brand: {
    monogram: "AG.",
    fullName: "Akshay Gupta",
  },
  navLinks: [
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ],
  resumePdfPath: "/resume.pdf",
  hero: {
    statusBadge: "Open to Entry-Level Software Developer & Full-Stack Roles",
    name: "Akshay Gupta",
    headline: "Software Developer · Full-Stack MERN & React",
    summary:
      "B.Tech Computer Engineering student at Silver Oak University (CGPA: 8.42) with two software internships at Depple Soft Tech. Building fast, responsive React interfaces, RESTful Node.js/Express APIs, role-based MongoDB workflows, and Google Gemini AI web applications.",
    primaryCta: { label: "View Projects", href: "#projects" },
    secondaryCta: { label: "Contact Me", href: "#contact" },
  },
  socials: {
    github: "https://github.com/Akshay-M-Gupta",
    linkedin: "https://www.linkedin.com/in/akshay-m-gupta-bb5579410",
    email: "mailto:mguptaakshay@gmail.com",
  },
  projects: [
    {
      id: "bloodconnect",
      title: "BloodConnect: Smart Blood Donation & Emergency Response",
      role: "Full-Stack Developer",
      date: "Dec 2026",
      category: ["Full-Stack"],
      featured: true,
      highlights: [
        "MERN platform connecting critical blood requests with nearby donors via progressive radius expansion (2.5 -> 30 km).",
        "Role-based portals for Patients, Donors, Verified Hospitals, Blood Banks, and Nodal Admins with permission-first location sharing.",
        "Includes ABO/Rh & plasma clinical compatibility engine, live blood bank inventory, multilingual UI (EN/HI/GU), and simulation lab.",
      ],
      architectureNote:
        "React 19 + Vite + Tailwind CSS v4 client paired with Express 5, Mongoose, Vitest integration suite, and Netlify Functions serverless adapter.",
      techStack: [
        "React",
        "JavaScript",
        "Node.js",
        "Express",
        "MongoDB",
        "Tailwind CSS",
        "Netlify",
        "Render",
      ],
      liveUrl: "https://bloodconnect-akshay.onrender.com/",
      githubUrl: "https://github.com/Akshay-M-Gupta/BloodConnect-",
    },
    {
      id: "ai-habit-tracker",
      title: "AI Habit Tracker",
      role: "Jr. Developer",
      date: "Aug 2026",
      category: ["Full-Stack", "AI"],
      featured: true,
      highlights: [
        "Full-stack habit tracking app with AI-generated suggestions powered by Google Gemini.",
        "Tracks daily habits and streaks to help users stay consistent.",
        "Secure user accounts with JWT-based authentication.",
      ],
      architectureNote:
        "MERN architecture with protected JWT routes, MongoDB streak aggregation, Tailwind CSS UI, and Google Gemini prompt integration.",
      techStack: [
        "React",
        "JavaScript",
        "Node.js",
        "Express",
        "MongoDB",
        "Tailwind CSS",
        "Google Gemini AI",
      ],
      liveUrl: "https://ai-habit-tracker-akshay.onrender.com/",
      githubUrl: "https://github.com/Akshay-M-Gupta/Ai-habit-Tracker",
    },
    {
      id: "facultypulse",
      title: "FacultyPulse: Anonymous Faculty Feedback System",
      role: "Software Developer",
      date: "Jun 2025",
      category: ["Full-Stack"],
      featured: true,
      highlights: [
        "Anonymous faculty feedback platform where students submit reviews without revealing their identity.",
        "Separate student and Head of Institution (HOI) workflows with role-based access control.",
        "Keeps review data confidential and visible only to authorized users. Deployed on Render.",
      ],
      architectureNote:
        "Role-based access control (RBAC) separating student submission pipelines from Head of Institution analytics in MongoDB.",
      techStack: ["React", "JavaScript", "Node.js", "Express", "MongoDB", "Render"],
      liveUrl: "https://facultypulse-akshay.onrender.com/",
      githubUrl:
        "https://github.com/Akshay-M-Gupta/FacultyPulse-Anonymous-Faculty-Feedback-System.",
    },
    {
      id: "medislot",
      title: "MediSlot: Smart Appointment Scheduling & No-Show Risk",
      role: "Full-Stack & ML Developer",
      date: "Dec 2026",
      category: ["Full-Stack", "AI", "ML & Python"],
      featured: true,
      developmentLevel: "Research-Based Functional MVP (Not Clinically Validated)",
      highlights: [
        "Full-stack Flask + SQLite appointment lifecycle system with Patient, Doctor, and Admin portals, double-booking DB constraints, waitlist auto-notifications, simulated reminders, and PDF/CSV reports.",
        "Trained and evaluated scikit-learn models on 2,000 cleaned, patient-unique records from the Vitória Medical Appointment No-Shows dataset (110,527 original, CC BY-NC-SA 4.0).",
        "Random Forest (balanced) selected (Validation ROC-AUC: 0.735, Test ROC-AUC: 0.723, Recall: 0.581) with Explainable AI factor attribution and an isolated Try Live Demo (no signup).",
      ],
      architectureNote:
        "Flask + CSRF/RBAC + SQLite transactional slot locking (uq_active_slot) paired with an 11-feature booking-time ML pipeline, ReportLab PDF export, and documented REST API (/api/v1/predict, /api/v1/models, /api/v1/slots).",
      datasetMeta:
        "Kaggle / OpenML Medical Appointment No Shows (110,527 original -> 2,000 patient-unique records; 1,200 train / 400 val / 400 test).",
      scopeLimitations:
        "Research-Based Functional MVP; not clinically validated. Predictions support reminders and planning only—never to deny care. Reminders are simulated in-app.",
      screenshot: "/screenshots/medislot-live.png",
      techStack: ["Python", "Flask", "SQLite", "scikit-learn", "ReportLab", "REST API"],
      liveUrl: "https://medislot-akshay.onrender.com/",
      githubUrl:
        "https://github.com/Akshay-M-Gupta/MediSlot-A-smart-appointment-scheduling-and-no-show-awareness.",
    },
    {
      id: "phishguard",
      title: "PhishGuard: Hybrid Phishing Detection & TLS Security Analyzer",
      role: "Full-Stack & Cybersecurity / ML Developer",
      date: "Dec 2026",
      category: ["Full-Stack", "AI", "ML & Python"],
      featured: true,
      developmentLevel: "Research-Based Functional MVP",
      highlights: [
        "Hybrid Django + scikit-learn analyzer combining ML phishing probability with insecure HTTP detection, live SSL/TLS certificate validation (expired, self-signed, hostname mismatch), lookalike detection, RDAP, and PDF/CSV reports.",
        "Trained on 2,000 domain-unique URLs from the UCI PhiUSIIL Phishing URL Dataset (235,795 original, CC BY 4.0) with zero domain leakage across splits.",
        "Random Forest achieved 0.818 Test Accuracy, 0.782 F1, and 0.844 ROC-AUC (with dataset www./path bias removed) alongside SSRF/DNS-rebinding protections, non-clickable URL display, and Try Live Demo.",
      ],
      architectureNote:
        "Django MVC + SQLite scan history with SSRF IP blocking, pinned-IP TLS handshake inspection (no untrusted HTML execution), and Random Forest + Logistic Regression XAI feature attribution.",
      datasetMeta:
        "UCI PhiUSIIL Phishing URL Dataset (235,795 original -> 2,000 domain-unique URLs; 1,000 phishing / 1,000 legitimate).",
      scopeLimitations:
        "Automated URL and TLS checks cannot certify any site as completely safe. External threat intel requires an optional Safe Browsing API key.",
      screenshot: "/screenshots/phishguard-live.png",
      techStack: ["Python", "Django", "scikit-learn", "SSL/TLS", "SSRF Defense", "Cybersecurity"],
      liveUrl: "https://phishguard-akshay.onrender.com/",
      githubUrl:
        "https://github.com/Akshay-M-Gupta/PhishGuard-Smart-phishing-link-detection-and-risk-awareness.",
    },
    {
      id: "food-demand-ml",
      title: "FoodWise: Food Demand Forecasting & Waste Management",
      role: "Full-Stack & ML Developer",
      date: "Dec 2026",
      category: ["Full-Stack", "AI", "ML & Python"],
      featured: true,
      developmentLevel: "Research-Based Functional MVP",
      highlights: [
        "Django canteen operations platform with chronological ML demand forecasting, 7-day prep projections, recipe-to-ingredient shortfall planning, negative-stock DB constraints, and PDF/CSV reports.",
        "Evaluated chronologically on 2,030 real-world weekly meal order records (Weeks 1–145 from Food Demand Forecasting, 456,548 original, ODbL); Gradient Boosting selected (Test MAE: 133.10, RMSE: 215.78, R²: 0.898).",
        "Separates leftover meals (prepared − consumed) from confirmed discarded waste with verified cost calculations and isolated Try Live Demo without signup.",
      ],
      architectureNote:
        "Django ORM + atomic stock transactions + chronological scikit-learn pipeline (Weeks 1–87 train, 88–116 val, 117–145 test) + ReportLab PDF & CSV exports.",
      datasetMeta:
        "Food Demand Forecasting ODbL dataset (456,548 original -> 2,030 chronological weekly records across 145 weeks) + separate demonstration canteen operations DB.",
      scopeLimitations:
        "Historical ML dataset reflects meal order demand (not measured plate waste) and omits public holiday/weather labels; canteen waste logs use isolated demo records.",
      screenshot: "/screenshots/foodwise-live.png",
      techStack: ["Python", "Django", "scikit-learn", "Gradient Boosting", "SQLite", "ReportLab"],
      liveUrl: "https://foodwise-demand-planner.onrender.com/",
      githubUrl:
        "https://github.com/Akshay-M-Gupta/-Food-Demand-Prediction-and-Waste-Management-",
    },
    {
      id: "react-quiz-app",
      title: "React Quiz App",
      role: "Frontend Developer",
      date: "Feb 2026",
      category: ["Frontend / UI"],
      featured: true,
      highlights: [
        "Interactive frontend quiz application built with React, JavaScript, Bootstrap, HTML, and CSS.",
        "Tracks question progression and calculates scored results dynamically in the browser.",
      ],
      architectureNote:
        "Component-driven React SPA using Bootstrap UI components and state-managed quiz scoring.",
      techStack: ["React", "JavaScript", "Bootstrap", "HTML", "CSS"],
      liveUrl: "https://react-quiz-akshay.onrender.com/",
      githubUrl: "https://github.com/Akshay-M-Gupta/React",
    },
    {
      id: "ui-ux-figma",
      title: "UI/UX Wireframes & System Design Diagrams",
      role: "UI/UX & System Designer",
      date: "Sep 2025",
      category: ["Frontend / UI"],
      featured: true,
      highlights: [
        "Collection of UML, ER, and DFD system engineering diagrams alongside domain wireframes.",
        "Covers healthcare, education, and e-commerce system workflows designed in Figma and Markdown.",
      ],
      architectureNote:
        "Structured software design repository containing Figma wireframes, entity-relationship models, and data-flow diagrams.",
      techStack: ["Figma", "UML", "ERD", "DFD", "UI/UX", "Wireframing"],
      githubUrl: "https://github.com/Akshay-M-Gupta/UI-And-UX-design-figma",
    },
  ],
  experience: [
    {
      id: "depple-mern-intern",
      role: "MERN Stack Web Developer Intern — Internship",
      company: "Depple Soft Tech",
      date: "Dec 2025",
      location: "On-site · Himmatnagar",
      highlights: [
        "Assisted in developing full-stack web applications using React, Node.js, Express, and MongoDB.",
        "Built and integrated RESTful APIs and database models to support core application features.",
      ],
      skills: ["React", "JavaScript", "MongoDB", "Express", "Node.js"],
      completionLetterUrl:
        "https://drive.google.com/file/d/1QjRfDp0IELL_dWfZh51It_rOyDIFm8ks/view?usp=drivesdk",
    },
    {
      id: "depple-react-intern",
      role: "Jr. React Frontend Developer Intern — Internship",
      company: "Depple Soft Tech",
      date: "Jun 2025",
      location: "On-site · Himmatnagar",
      highlights: [
        "Developed responsive, user-friendly web pages using React and Tailwind CSS.",
        "Integrated Node.js to enhance application functionality.",
        "Collaborated with the development team to deliver clean, maintainable UI components.",
      ],
      skills: ["React", "Tailwind CSS", "Node.js"],
      completionLetterUrl:
        "https://drive.google.com/file/d/1erKhyICZF06Nz7-U1Oyd9zz6whn8TDaw/view?usp=drivesdk",
    },
  ],
  skillGroups: [
    {
      category: "Frameworks & Libraries",
      items: ["React", "Node.js", "Express.js", "Tailwind CSS", "Laravel"],
    },
    {
      category: "Databases",
      items: ["MongoDB", "MySQL"],
    },
    {
      category: "Programming Languages",
      items: ["JavaScript", "Python", "Java", "C++", "C", "PHP", "HTML", "CSS"],
    },
    {
      category: "Tools & Platforms",
      items: ["Git", "GitHub", "VS Code", "Figma", "Vercel", "Netlify"],
    },
    {
      category: "Languages & Soft Skills",
      items: ["English", "Hindi", "Communication"],
    },
  ],
  education: {
    degree: "B.Tech in Computer Engineering (CE)",
    institution: "Silver Oak University",
    location: "Ahmedabad, India",
    duration: "2023 – 2027",
    cgpa: "8.42",
    certification: {
      title: "NPTEL Certificate",
      issuer: "NPTEL",
      subject: "Introduction to Algorithms and Analysis",
      certificateUrl:
        "https://drive.google.com/file/d/1_YmK6knZSGsmll5JRoacXQLiSViCSFXS/view?usp=drivesdk",
    },
  },
  contact: {
    email: "mguptaakshay@gmail.com",
    phone: "+91 9664939650",
    location: "Himmatnagar / Ahmedabad, India",
  },
};
