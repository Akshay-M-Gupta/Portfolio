export interface NavLink {
  label: string;
  href: string;
}

export type ProjectCategory = "All" | "Full-Stack" | "AI";

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  date: string;
  category: Exclude<ProjectCategory, "All">[];
  highlights: string[];
  architectureNote: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  date: string;
  location: string;
  highlights: string[];
  skills: string[];
  completionLetterUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  subject: string;
  certificateUrl?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  cgpa: string;
  certification: CertificationItem;
}

export interface ResumeData {
  brand: {
    monogram: string;
    fullName: string;
  };
  navLinks: NavLink[];
  resumePdfPath: string;
  hero: {
    statusBadge: string;
    name: string;
    headline: string;
    summary: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
  socials: {
    github: string;
    linkedin: string;
    email: string;
  };
  projects: ProjectItem[];
  experience: ExperienceItem[];
  skillGroups: SkillGroup[];
  education: EducationItem;
  contact: {
    email: string;
    phone: string;
    location: string;
  };
}

export const resumeData: ResumeData = {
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
    headline: "Software Developer · Full-Stack MERN & Next.js",
    summary:
      "B.Tech Computer Engineering student at Silver Oak University (CGPA: 8.42) with two software internships at Depple Soft Tech. Building fast, responsive React & Next.js interfaces, RESTful Node.js/Express APIs, role-based MongoDB workflows, and Google Gemini AI web applications.",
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
        "MERN + TypeScript platform connecting critical blood requests with nearby donors via progressive radius expansion (2.5 -> 30 km).",
        "Role-based portals for Patients, Donors, Verified Hospitals, Blood Banks, and Nodal Admins with permission-first location sharing.",
        "Includes ABO/Rh & plasma clinical compatibility engine, live blood bank inventory, multilingual UI (EN/HI/GU), and Monte Carlo simulation lab.",
      ],
      architectureNote:
        "React 19 + Vite + Tailwind v4 client paired with Express 5, Mongoose, Vitest integration suite, and Netlify Functions serverless adapter.",
      techStack: [
        "React",
        "TypeScript",
        "Node.js",
        "Express",
        "MongoDB",
        "Tailwind CSS",
        "Netlify",
      ],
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
        "Node.js",
        "Express",
        "MongoDB",
        "Tailwind CSS",
        "Google Gemini AI",
        "GitHub",
      ],
      liveUrl: "https://ai-habit-tracker-app.onrender.com/",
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
        "Keeps review data confidential and visible only to authorized users. Deployed on Vercel.",
      ],
      architectureNote:
        "Role-based access control (RBAC) separating student submission pipelines from Head of Institution analytics in MongoDB.",
      techStack: ["React", "Node.js", "Express", "MongoDB", "Vercel"],
      liveUrl: "https://faculty-pulse-two.vercel.app/",
      githubUrl:
        "https://github.com/Akshay-M-Gupta/FacultyPulse-Anonymous-Faculty-Feedback-System.",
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
        "Assisted in developing full-stack web applications using React, Node.js, Express, MongoDB, and Next.js.",
        "Built and integrated RESTful APIs and database models to support core application features.",
      ],
      skills: ["React", "MongoDB", "Express", "Node.js", "Next.js"],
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
      items: [
        "React",
        "Next.js",
        "Node.js",
        "Express.js",
        "Tailwind CSS",
        "Laravel",
      ],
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
