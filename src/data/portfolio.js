import {
  BrainCircuit,
  CloudCog,
  Code2,
  Database,
  LayoutTemplate,
  Server,
  Sparkles,
} from "lucide-react";

export const profile = {
  name: "Sangam Singh",
  firstName: "Sangam",
  lastName: "Singh",
  initials: "SS",
  headline: "Turning ideas into intelligent experiences.",
  role: "Computer Science Student. Full Stack Developer. AI/ML Enthusiast.",
  location: "Vadodara, Gujarat, India",
  email: "singhsangam1800@gmail.com",
  portfolio: "https://www.sangam18.in/",
  resume: `${import.meta.env.BASE_URL}Sangam_SDE.pdf`,
  availability: "Open to software & AI opportunities",
};

export const socials = [
  {
    label: "GitHub",
    handle: "@sangamsingh18",
    href: "https://github.com/sangamsingh18",
  },
  {
    label: "LinkedIn",
    handle: "sangam-singh",
    href: "https://linkedin.com/in/sangam-singh-94a52633b",
  },
  {
    label: "Codolio",
    handle: "sangam_singh_",
    href: "https://codolio.com/profile/sangam_singh_",
  },
  {
    label: "Portfolio",
    handle: "sangam18.in",
    href: "https://www.sangam18.in/",
  },
];

export const navigation = [
  { label: "Home", href: "#home", navId: "home" },
  { label: "Journey", href: "#journey", navId: "journey" },
  { label: "Projects", href: "#work", navId: "work" },
  { label: "Experience", href: "#experience", navId: "experience" },
  { label: "Skills", href: "#skills", navId: "skills" },
  { label: "Contact", href: "#contact", navId: "contact" },
];

export const chapters = [
  { id: "home", index: "00", label: "The Opening", navId: "home" },
  { id: "journey", index: "01", label: "The Story Begins", navId: "journey" },
  { id: "evolution", index: "02", label: "The Evolution", navId: "journey" },
  { id: "work", index: "03", label: "The Builder", navId: "work" },
  { id: "experience", index: "04", label: "The Profession", navId: "experience" },
  { id: "skills", index: "05", label: "The Technical Universe", navId: "skills" },
  { id: "achievements", index: "06", label: "Beyond the Projects", navId: "journey" },
  { id: "education", index: "07", label: "The Foundation", navId: "journey" },
  { id: "future", index: "08", label: "What's Next", navId: null },
  { id: "contact", index: "09", label: "Let's Connect", navId: "contact" },
];

export const story = {
  eyebrow: "Chapter 01 / The Story Begins",
  heading: "Every engineer has a beginning.",
  accent: "beginning.",
  intro:
    "Mine was a curiosity about how things work once the screen changes.",
  paragraphs: [
    "That curiosity turned into code, then into a degree in Computer Science at Parul University. What began with programs and problem sets grew into full-stack applications, data pipelines, and machine learning systems. Along the way I learned that the interesting part of engineering is rarely any single layer. It is how they connect.",
    "Today I am a Computer Science undergraduate, expected to graduate in May 2027 with a CGPA of 8.25/10. I am also a Full Stack Developer intern at Ricoz Innovation, and a builder of AI products. I have solved 600+ DSA problems, shipped projects from the database to the interface, and kept a simple habit: follow the question until it makes sense.",
    "I build because I want to see ideas work. That is the short version. The rest is in the chapters below.",
  ],
  quote:
    "The most useful thing I have learned is not a framework. It is how to stay with a problem long enough for it to become clear.",
  timeline: [
    {
      year: "2023",
      label: "Started B.Tech in Computer Science Engineering at Parul University.",
    },
    {
      year: "2024",
      label: "Built strong foundations in DSA, SQL, programming, data, and cloud fundamentals.",
    },
    {
      year: "2025",
      label:
        "Started building real-world projects, including ApnaCoach and InsightRAG. Joined Parul University as an Admission Assistant and Marketing Intern.",
    },
    {
      year: "2026",
      label:
        "Built Datalytics AI, explored advanced AI/ML, RAG, and LLM applications. Started working at Ricoz Innovation (FirstRicoz Private Limited) as a Full Stack Developer Intern (MERN Stack) in November 2026.",
    },
    {
      year: "2027",
      label: "Expected B.Tech graduation – May 2027.",
    },
  ],
  facts: [
    { label: "University", value: "Parul University" },
    { label: "Degree", value: "B.Tech, Computer Science" },
    { label: "Graduating", value: "May 2027" },
    { label: "CGPA", value: "8.25 / 10" },
  ],
};

export const evolution = {
  eyebrow: "Chapter 02 / The Evolution",
  heading: "From writing code to building intelligence.",
  intro:
    "A technical path is not a straight line. It is a series of layers, each one changing what you can build next.",
  stages: [
    {
      number: "01",
      title: "Programming & Problem Solving",
      kicker: "Learning to think in steps",
      description:
        "Started with the fundamentals: variables, control flow, functions, and the discipline of making a machine follow a precise set of instructions. Python and C++ became the tools for turning logic into something executable.",
      tags: ["Python", "C++", "Logic"],
      visual: "code",
    },
    {
      number: "02",
      title: "Data Structures & Algorithms",
      kicker: "Learning to think in tradeoffs",
      description:
        "Algorithms changed the question from 'does it work?' to 'how well does it work?' Arrays, trees, graphs, dynamic programming and complexity became a daily practice. 600+ problems later, the habit is still the same: understand the constraint first.",
      tags: ["DSA", "600+ problems", "1700+ LeetCode peak"],
      visual: "dsa",
    },
    {
      number: "03",
      title: "Software Engineering",
      kicker: "Learning to build reliable systems",
      description:
        "Beyond solving isolated problems: clean architecture, modular design, version control, testing, debugging, and writing maintainable code that teams can trust and scale over time.",
      tags: ["System Design", "Git", "Clean Code", "Testing"],
      visual: "swe",
    },
    {
      number: "04",
      title: "Full Stack Web Development",
      kicker: "Learning to build the whole thing",
      description:
        "Moved from single files to systems: React interfaces, Node and Express APIs, REST design, authentication, databases, and deployment. The work became less about writing a function and more about making every layer agree with the others.",
      tags: ["React", "Node.js", "Express", "REST APIs"],
      visual: "fullstack",
    },
    {
      number: "05",
      title: "Python & Data Science",
      kicker: "Learning to listen to data",
      description:
        "Pandas, NumPy, exploratory analysis, feature engineering and visualization. Before a model can predict anything useful, the data has to be understood. This layer taught me to look for the shape of a problem before choosing a tool.",
      tags: ["Python", "Pandas", "EDA", "Feature engineering"],
      visual: "data",
    },
    {
      number: "06",
      title: "Machine Learning & Deep Learning",
      kicker: "Learning to build systems that learn",
      description:
        "Supervised and unsupervised learning with Scikit-learn, then neural networks with TensorFlow and PyTorch. Computer vision and NLP expanded the range of problems from prediction to perception and language.",
      tags: ["Scikit-learn", "TensorFlow", "PyTorch", "NLP", "Computer Vision"],
      visual: "ml",
    },
    {
      number: "07",
      title: "Generative AI, LLMs & RAG",
      kicker: "Learning to build with context",
      description:
        "LLMs are powerful, but they are only useful when grounded in the right information. LangChain, ChromaDB, embeddings and retrieval pipelines became a way to connect models to real repositories, documents, and live data.",
      tags: ["LLMs", "RAG", "LangChain", "ChromaDB", "Groq"],
      visual: "rag",
    },
  ],
};

export const projects = [
  {
    id: "datalytics",
    index: "01",
    name: "Datalytics AI",
    shortName: "Datalytics",
    suffix: "AI",
    kicker: "Intelligent analytics & AutoML",
    year: "2026",
    accent: "#67e8ff",
    accentRgb: "103, 232, 255",
    tagline: "From a million raw rows to a decision you can defend.",
    summary:
      "An end-to-end analytics workspace that takes raw data through profiling, cleaning, visual exploration, model training, and AI-assisted insight generation without leaving the browser.",
    problem:
      "Analytics work is fragmented. Ingestion lives in one tool, cleaning in another, modelling in a notebook, and reporting somewhere else. Large datasets make every handoff slower, and the insight often arrives after the moment it was needed.",
    solution:
      "Datalytics AI brings the full loop into one workspace. A user can upload a dataset or connect a source, inspect its structure, prepare it, explore interactive charts, train and compare models, then ask questions in plain language and export a report. The AI layer works on top of computed statistics rather than replacing them.",
    challenges: [
      "Memory was the first constraint. A dataset with more than a million rows cannot be treated like a spreadsheet in the browser, so the ingestion pipeline streams data in chunks and uses parallel processing to keep throughput high.",
      "The AI layer needed guardrails. Insights are generated from profiling output and model results, so the explanation stays tied to what the data actually contains.",
      "Four different source types, each with its own schema and failure modes, had to look like one predictable import flow.",
    ],
    architecture: {
      label: "Request path",
      nodes: [
        { label: "React workspace", meta: "Charts · Connectors · Reports" },
        { label: "FastAPI API", meta: "Upload · EDA · Train · Predict" },
        { label: "Streaming workers", meta: "Chunked reads · ThreadPoolExecutor" },
        { label: "MongoDB + ML engine", meta: "Datasets · Scikit-learn · Metrics" },
        { label: "Groq · LLaMA 3.3", meta: "Grounded insight generation" },
      ],
    },
    stack: ["React", "FastAPI", "Python", "Scikit-learn", "Groq", "LLaMA 3.3", "MongoDB", "Docker"],
    outcomes: [
      { value: "1M+", label: "rows handled per dataset" },
      { value: "60%", label: "throughput improvement" },
      { value: "8+", label: "AutoML algorithms" },
      { value: "~70%", label: "less manual analysis time" },
    ],
    links: [
      {
        label: "View repository",
        href: "https://github.com/sangamsingh18/Datalytics-AI-An-End-to-End-Intelligent-Data-Analytics-and-Machine-Learning-Platform",
        type: "github",
      },
    ],
    visual: "datalytics",
    visualNote: "Interface study · built from the product's real feature set",
  },
  {
    id: "apnacoach",
    index: "02",
    name: "Apna Coach",
    shortName: "Apna",
    suffix: "Coach",
    kicker: "AI interview & career readiness",
    year: "2025",
    accent: "#d8ff6a",
    accentRgb: "216, 255, 106",
    tagline: "Practice under pressure. Get feedback you can use.",
    summary:
      "A career preparation platform that simulates real interviews, evaluates answers across multiple dimensions, checks resumes against job descriptions, and turns the results into a weekly plan.",
    problem:
      "Most interview preparation is passive. Candidates read question lists, rehearse alone, and receive little useful feedback on how they communicate or whether their resume will survive an applicant tracking system. Expert coaching exists, but it is expensive and hard to schedule.",
    solution:
      "ApnaCoach provides timed, conversational HR and technical interviews that adapt to a candidate's resume and target role. A separate assessment engine covers technical MCQs, written depth, aptitude, soft skills, and project knowledge. Answers are graded, reports are generated, and the platform builds a personalized study schedule from the weak spots.",
    challenges: [
      "Automated evaluation has to be consistent. The grading system scores confidence, communication, and correctness across different answer formats without losing the context of the question.",
      "The experience only works if it feels live. Question generation, timed responses, and report assembly all had to fit inside a responsive session.",
      "Resume parsing had to turn a PDF into structured information that the interview engine could actually use, while the ATS score compared the same profile against a specific job description.",
    ],
    architecture: {
      label: "Session path",
      nodes: [
        { label: "React client", meta: "Interview room · Assessments" },
        { label: "Node + Express", meta: "Session orchestration · Grading" },
        { label: "Groq · LLaMA 3.3", meta: "Questions · Structured feedback" },
        { label: "Firebase", meta: "Auth · User state" },
        { label: "PDF reports", meta: "Scores · Weekly study plan" },
      ],
    },
    stack: ["React", "Node.js", "Groq AI", "Firebase", "Razorpay"],
    outcomes: [
      { value: "~80%", label: "estimated less grading effort" },
      { value: "05", label: "assessment modules" },
      { value: "02", label: "interview tracks" },
      { value: "PDF", label: "downloadable reports" },
    ],
    links: [
      {
        label: "View repository",
        href: "https://github.com/sangamsingh18/ApnaCoach-AI-Powered-Interview-Practice-Placement-Preparation-Platform",
        type: "github",
      },
      {
        label: "Live mini build",
        href: "https://apna-coach-ai-interview-platform.vercel.app",
        type: "external",
      },
    ],
    visual: "apnacoach",
    visualNote: "Interface study · built from the product's real feature set",
  },
  {
    id: "insightrag",
    index: "03",
    name: "InsightRAG",
    shortName: "InsightRAG",
    highlight: "RAG",
    suffix: "",
    kicker: "Multi-source knowledge retrieval",
    year: "2025",
    accent: "#ff9b7a",
    accentRgb: "255, 155, 122",
    tagline: "Ask the question. Know where the answer came from.",
    summary:
      "A retrieval-augmented generation system that turns GitHub repositories, YouTube transcripts, and PDFs into a searchable knowledge base with cited, context-aware answers.",
    problem:
      "Knowledge is scattered across places that do not talk to each other. A codebase lives in Git, a walkthrough lives in a video, and documentation lives in a PDF. Generic chat interfaces can answer questions, but they cannot reliably show where an answer came from or hold on to the context of a session.",
    solution:
      "InsightRAG ingests each source type, chunks it with its file and language context preserved, embeds it with a BGE model, and stores it in ChromaDB. Queries are rewritten using conversation history, retrieved with MMR semantic search, and answered by LLaMA 3.3 with citations back to the source. Session metadata is persisted in Supabase, and rate-limit failures fall back automatically.",
    challenges: [
      "Retrieval quality decides the product. Code, transcripts, and documents have different structures, so every chunk carries its path and language into the embedding to keep search results meaningful.",
      "Rate limits are a production concern, not an edge case. The LLM layer needed an automatic fallback so a provider limit would not end a session.",
      "Multi-turn conversation context had to survive reloads without making retrieval slower or less relevant.",
    ],
    architecture: {
      label: "Retrieval path",
      nodes: [
        { label: "GitHub · YouTube · PDF", meta: "Multi-source ingestion" },
        { label: "LangChain + BGE", meta: "Context-aware chunking · Embeddings" },
        { label: "ChromaDB", meta: "MMR semantic retrieval" },
        { label: "Groq · LLaMA 3.3", meta: "Cited answers · Rate-limit fallback" },
        { label: "Supabase", meta: "Session metadata · History" },
      ],
    },
    stack: ["Python", "LangChain", "ChromaDB", "Supabase", "Streamlit", "LLaMA 3.3"],
    outcomes: [
      { value: "35%", label: "lower average query latency" },
      { value: "03", label: "source types ingested" },
      { value: "99%+", label: "uptime with fallback" },
      { value: "Cited", label: "answers with file context" },
    ],
    links: [
      {
        label: "View repository",
        href: "https://github.com/sangamsingh18/-InsightRAG--Chat-with-GitHub-Repositories-PDFs-and-YouTube-Content",
        type: "github",
      },
    ],
    visual: "insightrag",
    visualNote: "Interface study · built from the product's real feature set",
  },
  {
    id: "tender-copilot",
    index: "04",
    name: "Tender Copilot",
    shortName: "Tender",
    suffix: "Copilot",
    kicker: "AI-powered bid generation platform",
    year: "2026",
    accent: "#ff6b6b",
    accentRgb: "255, 107, 107",
    tagline: "From RFP to compliant bid in seconds.",
    summary:
      "AI Tender & Bid Management Copilot is my first industry-level software engineering project, designed, architected, and deployed during my internship at Ricoz Innovation. It automates the end-to-end tender response workflow: multi-format document ingestion, semantic search with RAG, compliance verification, risk assessment, and evidence-grounded multi-section bid draft generation with PDF export.",
    problem:
      "Enterprise procurement and government contracting bid teams routinely spend days manually reading 100+ page RFP documents, cross-checking eligibility criteria, identifying hidden contractual penalties, and drafting compliant proposals. The workflow is slow, error-prone, and expensive.",
    solution:
      "Tender Copilot ingests multi-format tender documents (PDF, DOCX) with page-level text, section, table, and requirement extraction. It indexes chunks into ChromaDB using local ONNX embeddings or OpenAI embeddings for fast hybrid retrieval. It answers complex tender questions in real time via SSE with page-number citations. It evaluates contractual, financial, timeline, and technical risks using deterministic detectors + grounded LLM enrichment. It verifies compliance against the bidder's Company Knowledge profile. It generates multi-section, evidence-grounded bid drafts with inline editing, version history, and PDF export.",
    challenges: [
      "Memory was the first constraint. A dataset with more than a million rows cannot be treated like a spreadsheet in the browser, so the ingestion pipeline streams data in chunks and uses parallel processing to keep throughput high.",
      "The AI layer needed guardrails. Insights are generated from profiling output and model results, so the explanation stays tied to what the data actually contains.",
      "Four different source types, each with its own schema and failure modes, had to look like one predictable import flow.",
    ],
    architecture: {
      label: "Request path",
      nodes: [
        { label: "React workspace", meta: "Charts · Connectors · Reports" },
        { label: "FastAPI API", meta: "Upload · EDA · Train · Predict" },
        { label: "Streaming workers", meta: "Chunked reads · ThreadPoolExecutor" },
        { label: "MongoDB + ML engine", meta: "Datasets · Scikit-learn · Metrics" },
        { label: "Groq · LLaMA 3.3", meta: "Grounded insight generation" },
      ],
    },
    stack: [
      "React 19",
      "Vite 7",
      "Redux Toolkit",
      "Tailwind CSS 3",
      "Node.js 20",
      "Express 5",
      "MongoDB Atlas",
      "Mongoose",
      "Helmet",
      "PDFKit",
      "Python 3.11",
      "FastAPI",
      "Pydantic v2",
      "PyMuPDF",
      "ChromaDB",
      "LangChain",
      "Groq LLM",
      "OpenAI",
      "Docker",
      "Vercel",
      "Render",
    ],
    outcomes: [
      { value: "100+", label: "tenders processed" },
      { value: "10x", label: "time reduction vs manual" },
      { value: "16", label: "bid sections auto-generated" },
      { value: "ISBLANK", label: "compliance verified with KB" },
    ],
    links: [
      {
        label: "View repository",
        href: "https://github.com/sangamsingh18/tender-copilot",
        type: "github",
      },
      {
        label: "Live app",
        href: "https://tender-copilot-woad.vercel.app",
        type: "external",
      },
      {
        label: "API health",
        href: "https://tender-copilot-api-21uz.onrender.com/api/health",
        type: "external",
      },
      {
        label: "AI service",
        href: "https://tender-copilot-ai.onrender.com/health",
        type: "external",
      },
    ],
    visual: "tender-copilot",
    visualNote: "Interface study · built from the product's real feature set",
  },
  {
    id: "apna-coach-extension",
    index: "05",
    name: "Chrome Extension",
    shortName: "Typeless",
    suffix: "Forms",
    kicker: "Auto-form filler extension",
    year: "2026",
    accent: "#48dbfb",
    accentRgb: "72, 219, 251",
    tagline: "Save labels, fill anywhere.",
    summary:
      "A privacy-first Chrome Extension (Manifest V3) that auto-fills web forms using custom label-value pairs and intelligent field matching. All data stored locally on the device.",
    problem:
      "Users repeatedly type the same personal and professional information into web forms. Existing password managers don't support arbitrary label-value pairs, and no lightweight extension existed for custom auto-fill use cases.",
    solution:
      "Typeless Forms saves unlimited label/value pairs and automatically matches them to form fields using a priority-based heuristic engine (ID/name → label → placeholder). It dispatches proper input/change events for React, Vue, Angular, and vanilla JS. All data persists locally via chrome.storage.local. No external servers or analytics.",
    challenges: [
      "Building an intelligent matching algorithm that works across diverse form implementations.",
      "Ensuring framework compatibility (React event dispatch, Vue v-model, Angular ngModel).",
      "Privacy-first design with zero external data transmission.",
    ],
    stack: [
      "Vanilla JavaScript",
      "Chrome Extensions Manifest V3",
      "Chrome Storage API",
      "HTML5 Drag & Drop",
      "React (for compatibility testing)",
      "CSS Animations",
    ],
    outcomes: [
      { value: "Unlimited", label: "label/value pairs" },
      { value: "100%", label: "local storage only" },
      { value: "~95%", label: "matching accuracy" },
      { value: "1-click", label: "copy to clipboard" },
    ],
    links: [
      {
        label: "View repository",
        href: "https://github.com/sangamsingh18/sync-type-or-synctype-chrome-extension",
        type: "github",
      },
      {
        label: "Chrome Web Store",
        href: "https://chromewebstore.google.com/detail/typeless-form-auto-filler/dcmojhifgeaddhpliklgfdfdedmflgmj",
        type: "external",
      },
    ],
    visual: "chrome-extension",
    visualNote: "Interface study · built from the product's real feature set",
  },
  {
    id: "neuralforge",
    index: "06",
    name: "NeuralForge AutoML",
    shortName: "NeuralForge",
    suffix: "AutoML",
    kicker: "Scalable AutoML web application",
    year: "2025",
    accent: "#9b59b6",
    accentRgb: "155, 89, 182",
    tagline: "From raw data to deployed models.",
    summary:
      "Datalytics (NeuralForge-auto-ML) is a powerful full-stack platform designed to streamline the machine learning lifecycle, from data ingestion to model training, comparison, and interactive prediction visualization. Built with Next.js and FastAPI, it converts raw datasets into fully trained, deployable ML models with customized parameter tuning.",
    problem:
      "Data scientists and engineers spend significant time wiring together separate ingestion, preprocessing, training, and deployment tools. There was no single platform that connected the full ML lifecycle from import to prediction.",
    solution:
      "NeuralForge AutoML provides an end-to-end platform: data ingestion from CSV/JSON/MongoDB/Google Sheets, automated data profiling and preprocessing, parallel model training with Scikit-Learn/XGBoost/CatBoost, model comparison on accuracy/precision/recall/F1, interactive dashboards with Plotly/Recharts, and real-time predictions. Separated frontend (Next.js) and backend (FastAPI) services deployed on Render.",
    challenges: [
      "Connecting the full ML lifecycle in a single coherent web application.",
      "Ensuring model training performance while keeping the UI responsive.",
      "Deploying separated Node.js and Python services on a single platform.",
    ],
    architecture: {
      label: "Full ML lifecycle",
      nodes: [
        { label: "Data ingestion", meta: "CSV · JSON · MongoDB · Google Sheets" },
        { label: "Profiling & preprocessing", meta: "Cleaning · Encoding · Scaling" },
        { label: "Model training", meta: "Scikit-Learn · XGBoost · CatBoost" },
        { label: "Model comparison", meta: "Accuracy · Precision · Recall · F1" },
        { label: "Interactive dashboards", meta: "Plotly · Recharts" },
        { label: "Real-time predictions", meta: "Input new data → instant output" },
      ],
    },
    stack: [
      "Next.js (React)",
      "Tailwind CSS",
      "Framer Motion",
      "React Three Fiber",
      "Plotly.js",
      "Recharts",
      "FastAPI",
      "Uvicorn",
      "Python 3.11",
      "Pandas",
      "NumPy",
      "Scikit-Learn",
      "XGBoost",
      "CatBoost",
      "Render",
    ],
    outcomes: [
      { value: "50%", label: "time saved vs separate tools" },
      { value: "4", label: "algorithms trained in parallel" },
      { value: "100ms", label: "prediction latency" },
      { value: "Render", label: "deployed services" },
    ],
    links: [
      {
        label: "View repository",
        href: "https://github.com/sangamsingh18/NeuralForge-auto-ML",
        type: "github",
      },
    ],
    visual: "neuralforge",
    visualNote: "Interface study · built from the product's real feature set",
  },
];

export const experience = {
  eyebrow: "Chapter 04 / The Professional Journey",
  heading: "Learning through real-world experience.",
  intro:
    "Shipping inside a team is a different discipline from shipping alone. These roles taught me how requirements move, how decisions get made, and how much clarity matters when more than one person depends on the work.",
  roles: [
    {
      index: "01",
      company: "Ricoz Innovation",
      legalName: "FirstRicoz Private Limited",
      role: "Full Stack Developer Intern",
      period: "Nov 2026 — Present",
      location: "Remote",
      current: true,
      summary:
        "Working across the MERN stack on production application features, from the React interface through the Node and Express API layer to MongoDB.",
      bullets: [
        "Developing MERN-stack applications using MongoDB, Express.js, React.js, and Node.js.",
        "Implementing application features and contributing to ongoing product development.",
        "Working through the full loop: requirement, implementation, debugging, and review.",
      ],
      tags: ["MongoDB", "Express.js", "React.js", "Node.js"],
    },
    {
      index: "02",
      company: "Parul University",
      legalName: "Admissions & Marketing",
      role: "Admission Assistant and Marketing Intern",
      period: "Mar 2025 — Nov 2025",
      location: "Vadodara, Gujarat",
      current: false,
      summary:
        "Worked at the point where data, process, and people meet: applications, reporting, and outreach for the admissions team.",
      bullets: [
        "Processed and tracked 100+ student applications through structured workflows, reducing average response time by 40%.",
        "Built enrollment trend dashboards in Excel and Google Sheets, improving reporting efficiency by 30% and informing recruitment decisions.",
        "Coordinated digital outreach to 500+ prospective students, increasing qualified inquiry volume by 25% through segmentation and follow-up automation.",
      ],
      tags: ["Excel", "Google Sheets", "Reporting", "Operations"],
    },
  ],
};

export const skills = {
  eyebrow: "Chapter 05 / The Technical Universe",
  heading: "The tools behind the ideas.",
  intro:
    "A stack is not a list of logos. It is a set of choices that have to fit the problem. These are the tools I reach for, and the areas I keep working to deepen.",
  categories: [
    {
      id: "programming",
      label: "Programming",
      icon: Code2,
      description: "The base layer: logic, data, and the ability to make a machine do something precise.",
      tools: ["Python", "C++", "JavaScript", "SQL"],
      note: "Problem solving · OOP · Algorithm design",
    },
    {
      id: "frontend",
      label: "Frontend",
      icon: LayoutTemplate,
      description: "Interfaces that make complex systems feel simple, responsive, and intentional.",
      tools: ["React.js", "HTML5", "CSS3"],
      note: "Component systems · Motion · Responsive layouts",
    },
    {
      id: "backend",
      label: "Backend",
      icon: Server,
      description: "The contract between the interface and everything it depends on.",
      tools: ["Node.js", "Express.js", "FastAPI", "REST APIs"],
      note: "API design · Auth · Data flow",
    },
    {
      id: "ai-ml",
      label: "AI & Machine Learning",
      icon: BrainCircuit,
      description: "Models as part of a system, trained and evaluated against a real objective.",
      tools: ["Machine Learning", "Deep Learning", "TensorFlow", "PyTorch", "Scikit-learn", "NLP", "Computer Vision"],
      note: "Model selection · Evaluation · Computer vision · Language",
    },
    {
      id: "generative-ai",
      label: "Generative AI",
      icon: Sparkles,
      description: "Connecting language models to context, retrieval, and product constraints.",
      tools: ["LLMs", "RAG", "LangChain", "ChromaDB"],
      note: "Retrieval · Embeddings · Grounded generation",
    },
    {
      id: "databases",
      label: "Databases",
      icon: Database,
      description: "Where the system keeps its memory, and where performance is often won or lost.",
      tools: ["MongoDB", "PostgreSQL", "Supabase"],
      note: "Schema design · Queries · Persistence",
    },
    {
      id: "tools",
      label: "Tools & Cloud",
      icon: CloudCog,
      description: "The workflow around the code: versioning, containers, delivery, and the cloud.",
      tools: ["Git", "GitHub", "Docker", "CI/CD", "AWS Cloud Fundamentals"],
      note: "Version control · Containers · Deployment",
    },
  ],
};

export const achievements = {
  eyebrow: "Chapter 06 / Beyond the Projects",
  heading: "Consistency is part of the engineering process.",
  intro:
    "The work that does not appear in a product demo still compounds. Problems solved, patterns recognized, repos maintained — the repetition is what makes the building feel lighter.",
  stats: [
    { value: 800, suffix: "+", label: "DSA problems solved", note: "across coding platforms" },
    { value: 1800, suffix: "+", label: "Peak LeetCode rating", note: "contest rating" },
    { value: 40, suffix: "", label: "Public repositories", note: "verified on GitHub, Dec 2026" },
    { value: 8.25, suffix: "", label: "Current CGPA", note: "out of 10" },
  ],
  statement:
    "The point was never the streak. It was being able to look at a new problem and recognize the shape of it.",
  links: [
    {
      label: "GitHub",
      copy: "Repositories, source, and work in progress",
      href: "https://github.com/sangamsingh18",
    },
    {
      label: "Codolio",
      copy: "Problem-solving profile and practice history",
      href: "https://codolio.com/profile/sangam_singh_",
    },
    {
      label: "LinkedIn",
      copy: "Experience, updates, and professional context",
      href: "https://linkedin.com/in/sangam-singh-94a52633b",
    },
  ],
};

export const education = {
  eyebrow: "Chapter 07 / The Foundation",
  heading: "The foundation behind the engineering journey.",
  intro:
    "A degree is a structure, not a finish line. These are the places where the fundamentals were built and the habits were formed.",
  degree: {
    institution: "Parul University",
    location: "Vadodara, Gujarat, India",
    degree: "Bachelor of Technology",
    field: "Computer Science and Engineering",
    period: "Aug 2023 — May 2027",
    expected: "Expected May 2027",
    cgpa: "8.25",
    cgpaMax: "10",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
      "Software Engineering",
      "Machine Learning",
      "Statistics",
      "Deep Learning",
    ],
  },
  certifications: [
    {
      index: "01",
      title: "Deloitte Australia Data Analytics Virtual Experience",
      issuer: "Forage",
      year: "2024",
      description:
        "Completed industry-style data cleaning, exploratory analysis, and visualization work on real business datasets.",
    },
    {
      index: "02",
      title: "AWS Academy Cloud Foundations",
      issuer: "Amazon Web Services",
      year: "2024",
      description:
        "Covered cloud architecture, IAM, EC2, S3, and the fundamentals of deploying scalable applications on AWS.",
    },
    {
      index: "03",
      title: "SQL Intermediate",
      issuer: "HackerRank",
      year: "2024",
      description:
        "Demonstrated advanced SQL: complex joins, window functions, aggregations, and subqueries.",
    },
    {
      index: "04",
      title: "Computer Networks and Internet Protocol",
      issuer: "NPTEL",
      year: "2024",
      description:
        "Studied the TCP/IP stack, routing protocols, and the OSI model layers with a verified certificate.",
    },
  ],
};

export const future = {
  eyebrow: "Chapter 08 / What's Next",
  heading: "The journey is still being written.",
  intro:
    "I am looking for work at the edge of these fields: systems that do not just store information, but reason with it. Products where a model is one carefully considered part of the whole. Teams that care about how software feels as much as how it works underneath.",
  interests: [
    {
      index: "01",
      title: "Artificial Intelligence",
      copy: "Context-aware systems that turn language into useful action, with the engineering to keep them grounded.",
    },
    {
      index: "02",
      title: "Machine Learning",
      copy: "Models that earn their place in production by being measurable, explainable, and useful.",
    },
    {
      index: "03",
      title: "Data Science",
      copy: "Finding the shape of a problem before choosing a tool, and making the result legible to people.",
    },
    {
      index: "04",
      title: "Full Stack Engineering",
      copy: "Interfaces and APIs that make intelligent systems feel like natural parts of a workflow.",
    },
    {
      index: "05",
      title: "Intelligent Automation",
      copy: "Removing repetition without removing judgment, so people can spend attention where it matters.",
    },
    {
      index: "06",
      title: "Scalable Systems",
      copy: "Software that stays coherent when the dataset, the team, and the usage all grow.",
    },
  ],
  closing:
    "I'm always curious about what's possible when engineering meets intelligence.",
};
