/**
 * Portfolio Data Configuration
 * ----------------------------
 * Edit this file to update any text, links, skills, projects,
 * experience, education, or achievements across the website.
 */

export const PERSONAL_INFO = {
  name: "Ankit Saini",
  initials: "AS",
  role: "Full-Stack Developer | Software Engineer",
  heroSubtitle: "Aspiring Software Engineer & Full-Stack Developer",
  heroIntro:
    "B.Tech Computer Science Engineering student at JECRC University, Jaipur (Class of 2027). I design and build modern, responsive, and scalable full-stack web applications with clean code and thoughtful user experiences.",
  location: "Jaipur, Rajasthan, India",
  email: "sainiankit6244@gmail.com",
  resumeUrl: "/Ankit_Saini_Resume.pdf",
  resumeFilename: "Ankit_Saini_Resume.pdf",
  profileImage: "/profile.jpg",
  github: "https://github.com/Ankit1233999",
  linkedin: "https://www.linkedin.com/in/ankit-saini-a063a529b/",
};

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const ABOUT_INFO = {
  headline: "Turning ideas into reliable, user-focused software.",
  paragraphs: [
    "I'm Ankit Saini, a B.Tech Computer Science Engineering undergraduate at JECRC University, Jaipur (graduating in 2027). My curiosity for how software works under the hood grew into a strong passion for full-stack web development and problem-solving.",
    "I enjoy working across the entire stack—from crafting clean, accessible user interfaces with React.js and Tailwind CSS to designing RESTful APIs and database schemas with Node.js, Express.js, Django, MySQL, and MongoDB. Along with hands-on project development, I continuously strengthen my foundations in Data Structures & Algorithms, OOP, DBMS, and Operating Systems.",
  ],
  highlights: [
    { label: "Degree", value: "B.Tech CSE (2023–2027)" },
    { label: "University", value: "JECRC University, Jaipur" },
    { label: "Focus", value: "Full-Stack Web & Problem Solving" },
    { label: "Current Role", value: "Web Dev Intern & Team Leader" },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: "programming",
    title: "Programming",
    accent: "from-indigo-500 to-violet-500",
    skills: [
      { name: "Python", level: 85 },
      { name: "C++", level: 85 },
      { name: "Java", level: 80 },
      { name: "JavaScript", level: 90 },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    accent: "from-sky-400 to-indigo-500",
    skills: [
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 90 },
      { name: "React.js", level: 88 },
      { name: "Next.js", level: 80 },
      { name: "Tailwind CSS", level: 90 },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    accent: "from-purple-500 to-pink-500",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 84 },
      { name: "Django", level: 78 },
      { name: "REST APIs", level: 88 },
    ],
  },
  {
    id: "database",
    title: "Database",
    accent: "from-emerald-400 to-cyan-500",
    skills: [
      { name: "MySQL", level: 84 },
      { name: "MongoDB", level: 85 },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    accent: "from-amber-400 to-orange-500",
    skills: [
      { name: "Git", level: 88 },
      { name: "GitHub", level: 90 },
      { name: "VS Code", level: 95 },
    ],
  },
  {
    id: "concepts",
    title: "Core Concepts",
    accent: "from-violet-500 to-sky-400",
    skills: [
      { name: "DSA", level: 85 },
      { name: "OOP", level: 88 },
      { name: "DBMS", level: 84 },
      { name: "Operating Systems", level: 80 },
    ],
  },
];

export const PROJECTS = [
  {
    id: "agileflow",
    title: "AgileFlow",
    subtitle: "Agile Project Management Tool",
    description:
      "A collaborative project management workspace featuring interactive sprint boards, task tracking, priority labels, and team workflow organization built for agile software teams.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    githubUrl: "https://github.com/Ankit1233999",
    theme: "indigo",
  },
  {
    id: "college-platform",
    title: "College Platform",
    subtitle: "College Search and Information System",
    description:
      "A centralized web platform enabling students to search, filter, and compare colleges, explore course details, eligibility criteria, and campus resources through a clean interface.",
    tech: ["React.js", "Django", "MySQL", "REST APIs", "CSS3"],
    githubUrl: "https://github.com/Ankit1233999",
    theme: "sky",
  },
  {
    id: "amazon-clone",
    title: "Amazon Clone",
    subtitle: "E-commerce Website",
    description:
      "A responsive full-stack e-commerce storefront with product browsing, category filtering, dynamic shopping cart management, user authentication, and checkout flow.",
    tech: ["React.js", "JavaScript", "Node.js", "MongoDB", "Tailwind CSS"],
    githubUrl: "https://github.com/Ankit1233999",
    theme: "purple",
  },
  {
    id: "ai-ats",
    title: "AI-Powered ATS",
    subtitle: "Applicant Tracking System",
    description:
      "An intelligent resume screening and applicant tracking system that parses candidate resumes, matches skills against job descriptions, and surfaces structured hiring insights.",
    tech: ["Python", "Next.js", "REST APIs", "Tailwind CSS", "MongoDB"],
    githubUrl: "https://github.com/Ankit1233999",
    theme: "cyan",
  },
];

export const EXPERIENCE = [
  {
    company: "Zaalima Development",
    position: "Web Development Intern & Team Leader",
    duration: "Aug 2026 – Nov 2026",
    location: "Remote",
    certificateUrl: "/Zaalima_Internship_Certificate.pdf",
    certificateId: "b0d771db443eea85121",
    responsibilities: [
      "Developed responsive web application features.",
      "Worked with React.js and Node.js.",
      "Coordinated team tasks and responsibilities.",
      "Collaborated on project development and debugging.",
    ],
  },
];

export const EDUCATION = [
  {
    degree: "B.Tech Computer Science Engineering",
    institution: "JECRC University, Jaipur",
    duration: "2023 – 2027",
    scoreLabel: "Current Percentage",
    scoreValue: "73.17%",
    details:
      "Pursuing undergraduate studies in Computer Science & Engineering with coursework in Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, and Operating Systems.",
  },
];

export const ACHIEVEMENTS = [
  {
    title: "Google Cloud Certificate",
    issuer: "Google Cloud",
    type: "Certification",
    description:
      "Completed foundational cloud computing training covering cloud infrastructure, deployment concepts, and modern cloud services.",
  },
  {
    title: "Web Development Certificate",
    issuer: "Zaalima Development",
    type: "Internship Certificate",
    certificateUrl: "/Zaalima_Internship_Certificate.pdf",
    description:
      "Completed Web Development Internship (05/08/2026 – 05/11/2026) at Zaalima Development. Certificate ID: b0d771db443eea85121.",
  },
  {
    title: "Hackathon Participant",
    issuer: "Tech Hackathon",
    type: "Achievement",
    description:
      "Collaborated in a fast-paced team environment to ideate, prototype, and present a working software solution under tight deadlines.",
  },
];
