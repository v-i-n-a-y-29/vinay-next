export type ProjectCategory = "full-stack" | "ai";

export interface Project {
  id: number;
  monogram: string;
  title: string;
  badge: string;
  categoryLabel: string;
  categories: ProjectCategory[];
  date: string;
  description: string;
  points: string[];
  tech: string[];
  links: {
    code?: string;
    live?: string;
  };
}

export interface WinItem {
  id: number;
  badge: string;
  title: string;
  summary: string;
  date: string;
  org: string;
}

export interface ExperienceItem {
  id: number;
  monogram: string;
  role: string;
  organization: string;
  period: string;
  current?: boolean;
  description: string[];
}

export interface EducationItem {
  id: number;
  monogram: string;
  degree: string;
  institution: string;
  period: string;
  grade: string;
  current?: boolean;
}

export const tldrPoints = [
  "Full-stack & AI developer shipping across web (React, Next.js, Node.js), backend (Express, FastAPI, MongoDB, PostgreSQL), and AI (RAG, LangChain, AWS Bedrock, Gemini API).",
  "Built Career Services Automation Portal (tested with 50+ students, scalable to 7,000+ users) and SkillBridge-AI (resume-to-job fit & interview prep in under 20s).",
  "Qualified Top 15 of 300+ teams at UPES Internal SIH Hackathon; Finalist among 300+ teams at HackVeda.",
  "B.Tech Computer Science student at UPES, Dehradun (9.04 CGPA) — open to SDE, full-stack & AI roles.",
];

export const wins: WinItem[] = [
  {
    id: 1,
    badge: "Top 15 / 300+ teams · SIH Internal",
    title: "UPES Internal SIH Hackathon",
    summary:
      "Qualified in the Top 15 out of 300+ competing teams at the UPES Internal Smart India Hackathon round with an end-to-end working solution.",
    date: "2025",
    org: "UPES, Dehradun",
  },
  {
    id: 2,
    badge: "Finalist / 300+ teams · HackVeda",
    title: "HackVeda Hackathon Finalist",
    summary:
      "Selected for the final round among 300+ teams by building Marine Insights — a multi-agent ocean intelligence platform on AWS Bedrock.",
    date: "Feb 2026",
    org: "HackVeda",
  },
];

export const projects: Project[] = [
  {
    id: 1,
    monogram: "C",
    title: "Career Services Automation Portal",
    badge: "7,000+ scale",
    categoryLabel: "Full-Stack · AI",
    categories: ["full-stack", "ai"],
    date: "Aug 2025",
    description:
      "AI-powered Career Services Automation Portal that streamlines internship monitoring and student evaluation for UPES with GPS attendance, adaptive quizzes, and AI mock interviews.",
    points: [
      "GPS attendance, quizzes & AI mock interviews.",
      "Adaptive quizzes + automated performance reports.",
      "Tested with 50+ students; scalable to 7000+ users.",
    ],
    tech: ["Next.js", "React", "Node.js", "MongoDB", "Python"],
    links: { live: "https://upes-samarth-internship.vercel.app/login" },
  },
  {
    id: 2,
    monogram: "S",
    title: "SkillBridge-AI",
    badge: "Under 20s",
    categoryLabel: "AI · Full-Stack",
    categories: ["full-stack", "ai"],
    date: "Jul 2026",
    description:
      "AI-powered interview preparation platform with PDF resume ingestion, skill-gap detection, match scoring, and tailored day-wise prep reports powered by Gemini API.",
    points: [
      "Engineered full-stack platform with React & Node.js, serving 5+ REST endpoints with MongoDB persistence.",
      "Integrated Gemini API for resume-to-job fit analysis, match score, tailored questions & day-wise prep plan.",
      "Built PDF ingestion pipeline using Multer & pdf-parse to extract text and generate complete reports in under 20s.",
      "Designed secure JWT auth with bcrypt password hashing and cookie-based session handling across protected routes.",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "Gemini API"],
    links: {
      code: "https://github.com/v-i-n-a-y-29/SkillBridge-AI",
      live: "https://skill-bridge-6ix17vrp3-vinays-projects-c26d759b.vercel.app/",
    },
  },
  {
    id: 3,
    monogram: "I",
    title: "Indi-lexiBot",
    badge: "Full RAG",
    categoryLabel: "AI · Legal Research",
    categories: ["ai"],
    date: "May 2026",
    description:
      "AI-powered legal research assistant for Indian law built on a full offline RAG pipeline with FAISS semantic search, MMR retrieval, and Gemini 2.5 Flash grounded answers.",
    points: [
      "Built an end-to-end offline pipeline for PDF ingestion, cleaning, chunking, embedding, and retrieval.",
      "Used FAISS-based semantic search with MMR retrieval for diverse and relevant legal context.",
      "Integrated Gemini 2.5 Flash to generate grounded, structured answers from retrieved documents.",
    ],
    tech: ["Python", "LangChain", "FAISS", "Gemini API", "RAG"],
    links: { code: "https://github.com/v-i-n-a-y-29/Indi-lexiBot" },
  },
  {
    id: 4,
    monogram: "M",
    title: "Marine Insights",
    badge: "HackVeda Finalist",
    categoryLabel: "Agentic AI · Cloud",
    categories: ["ai"],
    date: "Feb 2026",
    description:
      "Ocean intelligence platform analyzing fisheries and biodiversity using a multi-agent system on AWS Bedrock, partitioned RAG pipelines, and EfficientNet-B0 species classification.",
    points: [
      "Multi-agent system on AWS Bedrock for ocean data analysis.",
      "Partitioned RAG pipelines - increased retrieval accuracy by 30%.",
      "EfficientNet-B0 for fish species classification.",
    ],
    tech: ["AWS Bedrock", "Agentic AI", "RAG", "FastAPI", "Docker"],
    links: { code: "https://github.com/v-i-n-a-y-29/HackVeda" },
  },
  {
    id: 5,
    monogram: "N",
    title: "News Summarizer",
    badge: "Real-time",
    categoryLabel: "Full-Stack · Web",
    categories: ["full-stack"],
    date: "Nov 2025",
    description:
      "Full-stack platform for real-time news aggregation and summarization with responsive EJS UI, advanced filtering, and automated keyword-based content moderation.",
    points: [
      "Responsive EJS interface with real-time summaries.",
      "Advanced search & filtering - reduced content discovery time by 40%.",
      "Automated content moderation using keyword filtering.",
    ],
    tech: ["Node.js", "EJS", "MongoDB", "REST APIs"],
    links: {
      code: "https://github.com/ShubhangiDimri/News-Bite",
      live: "https://news-bite-production.up.railway.app/login",
    },
  },
  {
    id: 6,
    monogram: "S",
    title: "Mini Social Media Platform",
    badge: "JWT Auth",
    categoryLabel: "Full-Stack · Web",
    categories: ["full-stack"],
    date: "Aug 2025",
    description:
      "Lightweight social media platform with JWT authentication, bcrypt hashing, full CRUD posts, like/unlike engagement stats, and a responsive Tailwind CSS interface.",
    points: [
      "Secure auth with JWT tokens & bcrypt - protected routes via middleware.",
      "Full CRUD posts with like/unlike and per-user engagement stats.",
      "Responsive animated UI with EJS, Tailwind CSS & Animate.css.",
    ],
    tech: ["Node.js", "Express.js", "MongoDB", "EJS", "Tailwind CSS"],
    links: {
      code: "https://github.com/v-i-n-a-y-29/Mini-Social-Media",
      live: "https://mini-social-media-bice.vercel.app/",
    },
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: 1,
    monogram: "N2",
    role: "Full Stack Intern",
    organization: "Naiyo24",
    period: "Apr 2026 — Jul 2026",
    description: [
      "Developed and delivered custom web applications within a collaborative team environment.",
      "Translated complex client requirements into responsive, user-friendly front-end interfaces.",
      "Collaborated on the full development lifecycle, including building and testing client-specific digital products.",
    ],
  },
  {
    id: 2,
    monogram: "PE",
    role: "NGO Intern",
    organization: "Paryavaran Evam Jan Kalyan Samiti (PEJKS), Dehradun",
    period: "Jun 2024 — Jul 2024",
    description: [
      "Collaborated with a 5-member team to conduct healthcare awareness programs.",
      "Increased outreach to the transgender community by approximately 15%.",
    ],
  },
  {
    id: 3,
    monogram: "MT",
    role: "Mathematics Tutor",
    organization: "Private Tutoring",
    period: "2023 — 2026",
    description: [
      "Tutored 12th-grade students in Mathematics with a strong focus on fundamentals, accuracy, and speed.",
      "Explained complex topics in simple steps and built exam-ready problem-solving strategies through regular practice sets.",
    ],
  },
];

export const education: EducationItem[] = [
  {
    id: 1,
    monogram: "UP",
    degree: "B.Tech in Computer Science & Engineering",
    institution: "UPES, Dehradun",
    period: "Jul 2023 — Present",
    grade: "CGPA: 9.04 / 10",
    current: true,
  },
  {
    id: 2,
    monogram: "SV",
    degree: "12th, ISC",
    institution: "Summer Valley School, Dehradun",
    period: "Apr 2021 — Mar 2022",
    grade: "Percentage: 96.5%",
  },
  {
    id: 3,
    monogram: "SV",
    degree: "10th, ICSE",
    institution: "Summer Valley School, Dehradun",
    period: "Apr 2019 — Mar 2021",
    grade: "Percentage: 93.8%",
  },
];

export const stackCategories = [
  {
    name: "Languages",
    items: ["Java", "Python", "JavaScript", "TypeScript", "HTML", "CSS"],
  },
  {
    name: "Frontend",
    items: ["React.js", "Next.js", "Tailwind CSS", "Bootstrap", "EJS"],
  },
  {
    name: "Backend",
    items: ["Node.js", "Express.js", "FastAPI", "REST APIs", "Socket.io"],
  },
  {
    name: "Database",
    items: ["MongoDB", "PostgreSQL", "Redis", "FAISS"],
  },
  {
    name: "AI & Cloud",
    items: ["Gen AI", "Agentic AI", "RAG", "LangChain", "Gemini API", "AWS Bedrock", "Docker"],
  },
];

export const achievements = [
  "UPES Internal SIH Hackathon: Qualified in Top 15 out of 300+ teams",
  "HackVeda Hackathon Finalist: Selected for final round among 300+ teams",
];

export const socials = {
  email: "vinaysemwal392@gmail.com",
  phone: "+91 8630318509",
  linkedin: "https://www.linkedin.com/in/vinay-semwal-791663287/",
  github: "https://github.com/v-i-n-a-y-29",
  leetcode: "https://leetcode.com/u/vinaysemwal392/",
};
