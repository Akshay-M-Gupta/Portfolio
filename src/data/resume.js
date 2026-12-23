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
      highlights: [
        "Research-based Flask and REST API platform for managing medical appointments and estimating no-show risk.",
        "Supports smarter clinic scheduling through simple analytical dashboards and documented API endpoints.",
        "Integrates scikit-learn predictive modeling for healthcare appointment analytics.",
      ],
      architectureNote:
        "Python Flask backend serving documented REST endpoints paired with a scikit-learn no-show risk estimation pipeline.",
      techStack: ["Python", "Flask", "REST API", "scikit-learn", "Machine Learning"],
      liveUrl: "https://medislot-akshay.onrender.com/",
      githubUrl:
        "https://github.com/Akshay-M-Gupta/MediSlot-A-smart-appointment-scheduling-and-no-show-awareness.",
    },
    {
      id: "phishguard",
      title: "PhishGuard: Phishing Link Detection & Risk Awareness",
      role: "Full-Stack & ML Developer",
      date: "Dec 2026",
      category: ["Full-Stack", "AI", "ML & Python"],
      featured: true,
      highlights: [
        "Django web app that analyzes suspicious URLs and highlights common phishing indicators.",
        "Explains URL classification and security risk results in clear, beginner-friendly language.",
        "Uses Python and scikit-learn feature extraction for real-time web security awareness.",
      ],
      architectureNote:
        "Django MVC web app performing URL structural feature extraction and scikit-learn classification with explainable risk indicators.",
      techStack: ["Python", "Django", "scikit-learn", "Cybersecurity", "Machine Learning"],
      liveUrl: "https://phishguard-akshay.onrender.com/",
      githubUrl:
        "https://github.com/Akshay-M-Gupta/PhishGuard-Smart-phishing-link-detection-and-risk-awareness.",
    },
    {
      id: "food-demand-ml",
      title: "Food Demand Prediction & Waste Management",
      role: "Full-Stack & ML Developer",
      date: "Dec 2026",
      category: ["Full-Stack", "AI", "ML & Python"],
      featured: true,
      highlights: [
        "Research-based Django and Machine Learning app that predicts food demand and analyzes consumption patterns.",
        "Helps minimize food waste through data-driven forecasting and kitchen preparation planning.",
        "Powered by Random Forest and scikit-learn demand forecasting models.",
      ],
      architectureNote:
        "Django web interface backed by Random Forest and scikit-learn regression pipelines for canteen demand forecasting.",
      techStack: ["Python", "Django", "Random Forest", "scikit-learn", "Data Science"],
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
