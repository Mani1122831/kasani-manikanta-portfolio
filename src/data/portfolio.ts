export interface ProcessStep {
  step: string;
  title: string;
  detail: string;
  artifact: string;
}

export interface ProjectCaseStudy {
  id: string;
  index: string;
  name: string;
  tagline: string;
  category: string;
  status: string;
  imagePath: string;
  imageAlt: string;
  archetype:
    | "agritrade"
    | "foodova"
    | "resume"
    | "support"
    | "coding"
    | "agentic-rag";
  overview: string;
  problem: string;
  description: string;
  contribution: string;
  challenges: string;
  solution: string;
  technologies: string[];
  highlights: string[];
  processSteps: ProcessStep[];
  verifiedOutcomes: string[];
  githubUrl?: string;
  liveUrl?: string;
  repoNote?: string;
  sihRef?: string;
  accentHex: string;
}

export interface CredentialItem {
  id: string;
  title: string;
  program: string;
  category: string;
  focus: string;
  fileStatus: "placeholder" | "available";
  fileNote: string;
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  institution: string;
  detail: string;
  kind: "education" | "internship" | "learning";
  verifiedMetric?: string;
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  summary: string;
  items: string[];
}

export const personalIdentity = {
  fullName: "Kasani Manikanta",
  monogram: "MK",
  roleLine: "Aspiring AI Engineer | Full-Stack Developer | Generative AI Developer",
  heroHeadline: "AI ENGINEER IN THE MAKING.",
  heroSubheadline:
    "Building intelligent digital experiences through AI, engineering and creativity.",
  status: "Final-Year B.Tech Student",
  graduationYear: "2027",
  experienceLevel: "Fresher",
  location: "Guntur, Andhra Pradesh, India",
  email: "kasanimanikanta2005@gmail.com",
  phone: "+91 7013233556",
  phoneHref: "tel:+917013233556",
  github: "https://github.com/Mani1122831",
  linkedin: "https://www.linkedin.com/in/kasani-manikanta-377a99336/",
  languages: ["English", "Telugu", "Hindi"],
  interests: [
    "Generative AI",
    "Agentic AI",
    "AI-powered applications",
    "Full-Stack Development",
    "AI + Cloud Computing",
    "Intelligent automation",
    "Building practical products using modern technologies",
  ],
  storyParagraphs: [
    "I am a Computer Science and Engineering undergraduate at Kallam Haranadhareddy Institute of Technology (KHIT), affiliated with JNTU, graduating in 2027 with a cumulative CGPA of 8.04/10.",
    "My work sits where software engineering meets applied intelligence. Rather than stopping at isolated model notebooks, I focus on turning Gemini, retrieval pipelines, and agentic workflows into usable full-stack products with real authentication, structured data stores, and clear interfaces.",
    "As a motivated fresher, I learn by shipping end-to-end projects — from agricultural trade systems and culinary commerce platforms to developer co-pilots and enterprise RAG architectures — steadily refining code quality, system reliability, and user experience.",
  ],
} as const;

export const educationEntries = [
  {
    degree: "Bachelor of Technology — Computer Science and Engineering",
    institution: "Kallam Haranadhareddy Institute of Technology (KHIT), JNTU",
    period: "2023 – 2027 (Expected)",
    metricLabel: "CGPA",
    metricValue: "8.04 / 10",
  },
  {
    degree: "Intermediate — MPC",
    institution: "Sri Chaitanya Junior College, Guntur",
    period: "2023",
    metricLabel: "Percentage",
    metricValue: "88%",
  },
  {
    degree: "Secondary School Education",
    institution: "SHKVPBR School",
    period: "2021",
    metricLabel: "Percentage",
    metricValue: "79%",
  },
] as const;

export const skillGroups: SkillGroup[] = [
  {
    id: "programming",
    index: "01",
    title: "Programming",
    summary:
      "Core languages used across systems foundations, algorithmic problem solving, backend APIs, and interactive interfaces.",
    items: ["Python", "Java", "C", "C++", "SQL", "JavaScript"],
  },
  {
    id: "frontend",
    index: "02",
    title: "Frontend Development",
    summary:
      "Semantic document architecture, responsive layout systems, and accessible client-side engineering.",
    items: ["HTML5", "CSS3", "JavaScript", "Responsive Web Design"],
  },
  {
    id: "ai-ml",
    index: "03",
    title: "Artificial Intelligence & Machine Learning",
    summary:
      "Natural language understanding, transformer representations, and applied ML modeling workflows.",
    items: [
      "Artificial Intelligence",
      "Machine Learning",
      "NLP",
      "BERT",
      "Transformers",
    ],
  },
  {
    id: "genai",
    index: "04",
    title: "Generative AI & Agents",
    summary:
      "Context-grounded retrieval systems, structured LLM orchestration, and multi-step tool-using agents.",
    items: [
      "Generative AI",
      "Google Gemini",
      "Prompt Engineering",
      "Retrieval-Augmented Generation (RAG)",
      "AI Agents",
      "LangChain",
    ],
  },
  {
    id: "cloud",
    index: "05",
    title: "Cloud Technologies",
    summary:
      "Cloud fundamentals, managed AI services, and deployment readiness.",
    items: ["Google Cloud Platform"],
  },
  {
    id: "tools",
    index: "06",
    title: "Development Tools & Databases",
    summary:
      "Rapid AI application prototyping, relational and document databases, and disciplined version control.",
    items: [
      "Streamlit",
      "MongoDB",
      "PostgreSQL",
      "Git",
      "GitHub",
      "VS Code",
      "Jupyter Notebook",
    ],
  },
  {
    id: "cs-fundamentals",
    index: "07",
    title: "Computer Science Fundamentals",
    summary:
      "Foundational engineering principles guiding clean system architecture and reliable data modeling.",
    items: [
      "Data Structures and Algorithms",
      "Computer Networks",
      "Database Management",
      "Object-Oriented Programming",
      "Machine Learning",
      "Cloud Computing",
    ],
  },
];

export const projectsData: ProjectCaseStudy[] = [
  {
    id: "agritrade-hub-ai",
    index: "01",
    name: "AgriTrade Hub AI",
    tagline: "From Farm to Market. One Intelligent Platform.",
    category: "Full-Stack AI Marketplace",
    status: "Live Deployment · SIH 2026 Concept (SIH26033)",
    imagePath: "/images/projects/agritrade-hub-ai.webp",
    imageAlt: "Architectural diorama of terraced agricultural fields and brushed bronze logistics corridors for AgriTrade Hub AI",
    sihRef: "SIH 2026 — SIH26033",
    archetype: "agritrade",
    overview:
      "Built in alignment with Smart India Hackathon 2026 Problem Statement SIH26033, AgriTrade Hub AI models a direct agricultural commerce corridor between farmers, FPOs, mandi sellers, households, and institutional bulk buyers.",
    problem:
      "Farmers and FPOs often struggle to reach institutional buyers directly, compare transparent demand requirements, and coordinate cold-chain or regional produce logistics.",
    description:
      "An intelligent agricultural marketplace connecting farmers, Farmer Producer Organizations (FPOs), mandi sellers, household consumers, and institutional bulk buyers within one unified platform.",
    contribution:
      "Architected the React + TypeScript client and Express + MongoDB backend, implementing role-aware trade workflows, email OTP verification, Leaflet route mapping, Gemini-assisted product discovery, and partner Google Sheets sync.",
    challenges:
      "Keeping the marketplace usable across unreliable database connectivity and external API configurations while separating estimated logistics/price insights from verified catalogue records.",
    solution:
      "Built modular REST controllers paired with a resilient local fallback store (`resilientStore`), explicit estimate labeling on AI/logistics projections, JWT + Nodemailer OTP flows, and structured Google Sheets sync auditing.",
    technologies: [
      "React 18",
      "TypeScript",
      "Tailwind CSS",
      "Leaflet",
      "Node.js",
      "Express",
      "MongoDB",
      "Google Gemini",
      "Google Sheets API",
      "Nodemailer",
    ],
    highlights: [
      "Direct farmer/FPO produce listing & buyer requirement matching",
      "Voice assistant & natural-language catalogue discovery",
      "Email OTP authentication & role-scoped partner controls",
      "Logistics route visualization & Google Sheets sync audit",
    ],
    processSteps: [
      {
        step: "01",
        title: "Trade Workflow & SIH26033 Alignment",
        detail:
          "Mapped multi-role requirements across farmers, FPOs, household consumers, and bulk buyers into unified listing and buyer-requirement schemas.",
        artifact: "Product.js · BuyerRequirement.js · Order.js",
      },
      {
        step: "02",
        title: "Authentication, OTP & Data Continuity",
        detail:
          "Implemented JWT authorization with Nodemailer email OTP flows alongside `resilientStore` fallback handling so catalogue browsing works even without external DB connectivity.",
        artifact: "authController.js · PasswordOtp.js · resilientStore.js",
      },
      {
        step: "03",
        title: "Gemini Discovery & Logistics Mapping",
        detail:
          "Connected Google GenAI natural-language discovery and Leaflet route visualization while explicitly labeling AI forecasts and route calculations as estimates.",
        artifact: "agriIntelligenceService.js · logisticsController.js",
      },
      {
        step: "04",
        title: "Partner Reporting & Deployment",
        detail:
          "Added idempotent Google Sheets synchronization with audit logs (`SyncAudit`, `PartnerShareAudit`) and deployed the web client publicly on Vercel.",
        artifact: "googleSheetsController.js · agritadehub.vercel.app",
      },
    ],
    verifiedOutcomes: [
      "Deployed live frontend accessible at agritadehub.vercel.app with full source published on GitHub.",
      "Implemented separate client (React/TypeScript/Vite) and server (Express/Mongoose) workspaces with audit utilities.",
      "Maintained strict honesty boundaries: AI price projections and logistics estimates are explicitly flagged as estimates.",
    ],
    githubUrl: "https://github.com/Mani1122831/Agritadehub",
    liveUrl: "https://agritadehub.vercel.app/",
    accentHex: "#9BB88A",
  },
  {
    id: "foodova",
    index: "02",
    name: "FOODOVA",
    tagline: "Intelligent Food Discovery & Ordering Platform.",
    category: "Full-Stack Commerce & Multimodal UI",
    status: "Live Deployment",
    imagePath: "/images/projects/foodova.webp",
    imageAlt: "Matte obsidian ceramic tableware and brushed bronze culinary tools on dark slate for FOODOVA",
    archetype: "foodova",
    overview:
      "FOODOVA is an end-to-end food ordering and discovery application uniting MongoDB persistence, OTP account recovery, automated email receipts, and optional Gemini-assisted multimodal browsing.",
    problem:
      "Standard food-ordering interfaces rely heavily on repetitive search bars and rigid mouse/touch navigation without intelligent dietary guidance or alternative input accessibility.",
    description:
      "A full-stack food e-commerce application combining catalog discovery, MongoDB-backed cart and order workflows, email OTP password recovery, and Gemini-powered culinary assistance.",
    contribution:
      "Developed the full-stack MERN architecture with bcrypt/JWT authentication, forgot-password OTP flows, Nodemailer order confirmation emails, Gemini culinary sommelier & product imagery services, and accessible gesture/voice controls.",
    challenges:
      "Ensuring reliable user and catalog continuity across deployed serverless/local environments and preventing accidental triggers during voice or webcam gesture navigation.",
    solution:
      "Implemented fallback auth/order/data stores alongside MongoDB models, added explicit voice confirmation checks before order placement, and built confidence-threshold debouncing for gesture interactions.",
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Google Gemini",
      "Nodemailer",
      "JWT & bcrypt",
    ],
    highlights: [
      "User registration, JWT sessions & forgot-password email OTP workflow",
      "MongoDB catalog, cart state & automated order receipt emails",
      "Gemini culinary assistant & AI product imagery service",
      "Optional hands-free gesture & voice-assisted ordering modes",
    ],
    processSteps: [
      {
        step: "01",
        title: "Catalog, Cart & Order Modeling",
        detail:
          "Structured Mongoose schemas for Users, Categories, Products, Carts, Orders, and OTP tokens with automated database seeding.",
        artifact: "backend/src/models/* · utils/seed.js",
      },
      {
        step: "02",
        title: "Security, OTP Recovery & Email Receipts",
        detail:
          "Added bcrypt password hashing, JWT middleware, forgot-password OTP recovery, and HTML order confirmation dispatches via Nodemailer.",
        artifact: "auth.controller.js · email/emailService.js",
      },
      {
        step: "03",
        title: "Gemini Assistant & Imagery Services",
        detail:
          "Integrated Gemini culinary guidance grounded on catalog items along with an AI product image service and heuristic fallback.",
        artifact: "controllers/ai.controller.js · geminiImageService.js",
      },
      {
        step: "04",
        title: "Multimodal Accessibility & Vercel Deployment",
        detail:
          "Added optional speech recognition (with confirmation safety check) and webcam gesture navigation, plus Supertest API coverage.",
        artifact: "frontend/src/gestures · foodova-mcp.vercel.app",
      },
    ],
    verifiedOutcomes: [
      "Deployed publicly at foodova-mcp.vercel.app with complete frontend, Express backend, and Docker configuration on GitHub.",
      "Implemented fallback authentication and order stores so core browsing stays resilient if MongoDB is unavailable.",
      "Distinct project codebase and identity separate from the watch-store repository.",
    ],
    githubUrl: "https://github.com/Mani1122831/FOODOVA-MCP",
    liveUrl: "https://foodova-mcp.vercel.app/",
    accentHex: "#D99364",
  },
  {
    id: "ai-resume-analyzer",
    index: "03",
    name: "AI Resume Analyzer",
    tagline: "Evidence-Based Resume & Job Alignment.",
    category: "Applied NLP & Career Intelligence",
    status: "Live Streamlit App",
    imagePath: "/images/projects/ai-resume-analyzer.webp",
    imageAlt: "Layered smoked-glass optical plates with etched bronze calibration lines for AI Resume Analyzer",
    archetype: "resume",
    overview:
      "A focused Python + Streamlit utility engineered to compare candidate resumes against target job descriptions while enforcing strict evidence-only grounding and prompt-injection defenses.",
    problem:
      "Job seekers often receive vague feedback or opaque match numbers without seeing which specific skills in their resume match or miss a target job description.",
    description:
      "A Python and Streamlit application that extracts PDF resume text and uses Google Gemini structured prompting to compare candidate evidence against a target job description.",
    contribution:
      "Built the end-to-end Streamlit pipeline, PDF text extraction with size/character guards, structured JSON schema parsing, and downloadable feedback report generation.",
    challenges:
      "Preventing prompt injection embedded inside untrusted resume or job description text and stopping the model from fabricating skills not evidenced in the uploaded PDF.",
    solution:
      "Enforced strict evidence-only system instructions, untrusted-input isolation, explicit non-ATS holistic score disclosures, and deterministic JSON output validation before rendering.",
    technologies: [
      "Python",
      "Streamlit",
      "Google Gemini",
      "NLP",
      "pypdf",
      "Prompt Engineering",
    ],
    highlights: [
      "PDF extraction up to 10 MB with boundary validation",
      "Matching vs. missing skill breakdown grounded strictly in resume text",
      "Actionable improvement guidance & tailored interview prep prompts",
      "Downloadable structured evaluation summary",
    ],
    processSteps: [
      {
        step: "01",
        title: "Safe PDF Ingestion & Input Bounds",
        detail:
          "Implemented `pypdf` extraction capped at 10 MB and 25,000 resume characters (12,000 JD characters) with minimum length validation.",
        artifact: "app.py · MAX_PDF_BYTES / MAX_RESUME_CHARS",
      },
      {
        step: "02",
        title: "Prompt-Injection & Evidence Rules",
        detail:
          "Treated uploaded resume and JD text as untrusted data inside system instructions, forbidding fabricated skills or simulated ATS claims.",
        artifact: "SYSTEM_INSTRUCTION · OUTPUT_FORMAT",
      },
      {
        step: "03",
        title: "Structured JSON Schema Parsing",
        detail:
          "Requested deterministic JSON responses covering match score, rationale, matching/missing skills, strengths, weaknesses, and interview prompts.",
        artifact: "google-genai · structured JSON parser",
      },
      {
        step: "04",
        title: "Downloadable Report & Cloud Hosting",
        detail:
          "Added one-click evaluation report export and published the application live on Streamlit Community Cloud.",
        artifact: "ai-resume-analyzer-manikanta.streamlit.app",
      },
    ],
    verifiedOutcomes: [
      "Published live demo at ai-resume-analyzer-manikanta.streamlit.app alongside clean Python source on GitHub.",
      "Eliminated hallucinated credential suggestions through explicit evidence-only system prompting.",
    ],
    githubUrl: "https://github.com/Mani1122831/ai-resume-analyzer",
    liveUrl: "https://ai-resume-analyzer-manikanta.streamlit.app/",
    accentHex: "#C8A97E",
  },
  {
    id: "ai-customer-support-chatbot",
    index: "04",
    name: "AI Customer Support Chatbot",
    tagline: "Source-Grounded PDF Support Assistant (Smartify AI).",
    category: "Retrieval-Augmented Generation",
    status: "Verified Source Repository",
    imagePath: "/images/projects/ai-customer-support-chatbot.webp",
    imageAlt: "Obsidian and frosted-glass acoustic prism above concentric bronze retrieval rings for AI Customer Support Chatbot",
    archetype: "support",
    overview:
      "Smartify AI is a lightweight, transparent PDF-grounded customer support assistant built in Python and Streamlit, demonstrating semantic retrieval without opaque vector-database black boxes.",
    problem:
      "Generic support chatbots hallucinate policy answers because they respond from ungrounded model memory rather than the organization's uploaded documentation.",
    description:
      "An AI-powered customer support chatbot built with Python, Streamlit, and Google Gemini that ingests support PDFs and retrieves relevant document chunks to generate source-aware answers.",
    contribution:
      "Implemented multi-PDF page extraction, word-window chunking, Gemini embedding generation, cosine-similarity vector ranking in NumPy, and conversational Streamlit UI.",
    challenges:
      "Delivering fast, zero-hallucination document retrieval with transparent page citations without heavy external infrastructure dependencies.",
    solution:
      "Built a lightweight in-session vector index using NumPy cosine similarity over chunked PDF pages (verified directly from the published `ai-customer-support-chatbot` repo), attributing answers to source filenames and page numbers.",
    technologies: [
      "Python",
      "Streamlit",
      "Google Gemini",
      "RAG",
      "NumPy",
      "pypdf",
    ],
    highlights: [
      "Page-level PDF ingestion and 180-word semantic chunking",
      "Embedding-based similarity retrieval with source page attribution",
      "Context-grounded support responses via Google Gemini",
      "Interactive chat history and quick-question triggers",
    ],
    processSteps: [
      {
        step: "01",
        title: "Multi-PDF Page Extraction",
        detail:
          "Normalized whitespace and preserved exact filename and page-number metadata across uploaded PDF documents via `pypdf`.",
        artifact: "extract_pdf_text() in app.py",
      },
      {
        step: "02",
        title: "180-Word Chunking Pipeline",
        detail:
          "Split extracted document text into compact ~180-word chunks retaining source provenance for every segment.",
        artifact: "make_chunks(words_per_chunk=180)",
      },
      {
        step: "03",
        title: "Gemini Embeddings & NumPy Cosine Match",
        detail:
          "Computed vector embeddings via `google-genai` and ranked top matching chunks directly with NumPy cosine similarity.",
        artifact: "document_embeddings · NumPy similarity",
      },
      {
        step: "04",
        title: "Source-Cited Support Responses",
        detail:
          "Grounded Gemini generation strictly on top retrieved chunks and surfaced quick-question buttons inside Streamlit session state.",
        artifact: "Smartify AI Streamlit workspace",
      },
    ],
    verifiedOutcomes: [
      "Verified directly from Mani1122831/ai-customer-support-chatbot (`app.py` and `requirements.txt`).",
      "Implemented self-contained RAG using `google-genai`, `pypdf`, and `numpy` without external vector DB setup overhead.",
    ],
    githubUrl: "https://github.com/Mani1122831/ai-customer-support-chatbot",
    repoNote:
      "Verified against repository source: implements custom NumPy cosine-similarity retrieval over Gemini embeddings with pypdf.",
    accentHex: "#82A8C2",
  },
  {
    id: "ai-coding-assistant",
    index: "05",
    name: "AI Coding Assistant",
    tagline: "Full-Lifecycle Developer Co-Pilot Workspace.",
    category: "Generative AI Developer Tooling",
    status: "Verified Source Repository",
    imagePath: "/images/projects/ai-coding-assistant.webp",
    imageAlt: "Interlocking anodized gunmetal and champagne-bronze modular engineering sculpture for AI Coding Assistant",
    archetype: "coding",
    overview:
      "A structured Python and Streamlit engineering workspace designed around modular service layers, persistent MongoDB history, user authentication, and automated secret redaction.",
    problem:
      "Developers switching between disconnected prompts for debugging, refactoring, testing, and security checks lose session history and risk leaking sensitive credentials.",
    description:
      "A Streamlit-based coding workspace powered by Google Gemini and MongoDB Atlas supporting code generation, debugging, plain-English explanation, refactoring, cross-language conversion, test synthesis, and security auditing.",
    contribution:
      "Designed the modular service layer (`code_service`, `auth_service`, `history_service`, `security_service`, `email_service`) with user authentication, SHA-256 password reset tokens, and persistent coding history.",
    challenges:
      "Ensuring user-submitted snippets stored in persistent coding history never expose accidental API keys or secrets.",
    solution:
      "Built automated secret and credential redaction inside the persistence pipeline alongside bcrypt password hashing, user-isolated MongoDB history, and audit logging.",
    technologies: [
      "Python",
      "Streamlit",
      "Google Gemini",
      "MongoDB",
      "bcrypt",
      "Generative AI",
    ],
    highlights: [
      "7 engineering workflows: generate, debug, explain, refactor, convert, test, security audit",
      "User authentication with bcrypt hashing & SHA-256 SMTP reset tokens",
      "Automated secret/credential redaction before MongoDB persistence",
      "File upload analysis and activity audit trail",
    ],
    processSteps: [
      {
        step: "01",
        title: "Modular Service Architecture",
        detail:
          "Separated domain schemas (`models/schemas.py`) from LLM orchestration, file handling, MongoDB persistence, and auth services.",
        artifact: "services/code_service.py · models/schemas.py",
      },
      {
        step: "02",
        title: "Authentication & Reset Security",
        detail:
          "Built user registration, bcrypt login verification, and single-use SHA-256 password reset token workflows with SMTP email delivery.",
        artifact: "services/auth_service.py · email_service.py",
      },
      {
        step: "03",
        title: "Seven Developer Workflows",
        detail:
          "Implemented structured Gemini prompt templates for code generation, debugging, explanation, refactoring, language conversion, test synthesis, and security auditing.",
        artifact: "prompts/ · services/llm_service.py",
      },
      {
        step: "04",
        title: "Secret Redaction & Audit Persistence",
        detail:
          "Added automatic credential/secret redaction prior to saving user-isolated interaction history and activity logs to MongoDB.",
        artifact: "services/history_service.py · security_service.py",
      },
    ],
    verifiedOutcomes: [
      "Verified locally and on GitHub (`Mani1122831/AI-Coding-Assistant`) with complete service separation and pytest configuration.",
      "Protected persisted developer snippets through pre-storage secret redaction.",
    ],
    githubUrl: "https://github.com/Mani1122831/AI-Coding-Assistant",
    accentHex: "#A49DC4",
  },
  {
    id: "enterprise-agentic-rag",
    index: "06",
    name: "Enterprise Agentic RAG",
    tagline: "Multi-Agent Knowledge Retrieval & Guarded Execution.",
    category: "Agentic AI Architecture",
    status: "Local Architecture Repository · In Active Verification",
    imagePath: "/images/projects/enterprise-agentic-rag.webp",
    imageAlt: "Sculptural 3D obsidian and bronze knowledge-graph lattice for Enterprise Agentic RAG",
    archetype: "agentic-rag",
    overview:
      "An architecture-first Agentic RAG platform combining a FastAPI multi-agent backend, PostgreSQL `pgvector` + BM25 hybrid retrieval, Redis caching, safety guardrails, and an automated evaluation harness.",
    problem:
      "Enterprise knowledge assistants must combine semantic and keyword retrieval while enforcing role permissions, prompt-injection defense, PII redaction, and reproducible quality evaluation.",
    description:
      "An enterprise-oriented Agentic RAG platform pairing a FastAPI multi-agent backend (router, planner, executor, orchestrator) with PostgreSQL (`pgvector`), Redis, Google Gemini / Vertex AI, and a Next.js + TypeScript interface.",
    contribution:
      "Structured the multi-agent orchestration modules, hybrid vector + BM25 retrieval pipeline, RBAC and prompt-injection/PII safety guardrails, and automated RAG/agent/safety evaluation modules.",
    challenges:
      "Coordinating multi-step agent planning, permission-filtered document retrieval, and safety checks without sacrificing traceability or observability.",
    solution:
      "Separated agent policies, database repositories, safety evaluators, and regression test suites inside a clean containerized FastAPI + Next.js architecture.",
    technologies: [
      "Python",
      "FastAPI",
      "Google Gemini / Vertex AI",
      "PostgreSQL",
      "pgvector",
      "Redis",
      "Next.js",
      "RAG & Agentic AI",
    ],
    highlights: [
      "Agent router, planner, executor, and policy orchestration layer",
      "Hybrid vector (`pgvector`) + BM25 retrieval architecture",
      "Prompt-injection defense, PII guardrails & RBAC document permissions",
      "Dedicated RAG, safety, and regression evaluation suite",
    ],
    processSteps: [
      {
        step: "01",
        title: "Multi-Agent Routing & Planning",
        detail:
          "Built explicit state, policy, router, planner, executor, and orchestrator modules inside FastAPI for inspectable multi-step execution.",
        artifact: "app/agents/router.py · planner.py · orchestrator.py",
      },
      {
        step: "02",
        title: "Hybrid Vector + BM25 Retrieval",
        detail:
          "Combined PostgreSQL `pgvector` semantic search with `rank-bm25` lexical matching and Redis caching for grounded synthesis.",
        artifact: "app/database/repositories.py · pgvector + Redis",
      },
      {
        step: "03",
        title: "RBAC, PII & Prompt-Injection Guardrails",
        detail:
          "Scoped document visibility by role (Admin, Manager, Employee) and wired safety checks and audit logging into API middleware.",
        artifact: "app/agents/policies.py · api/middleware.py",
      },
      {
        step: "04",
        title: "Evaluation & Regression Harness",
        detail:
          "Created dedicated evaluators for RAG grounding, agent tool routing, safety compliance, and regression tracking alongside a Next.js frontend.",
        artifact: "app/evaluation/* · frontend/",
      },
    ],
    verifiedOutcomes: [
      "Verified modular FastAPI backend, `pgvector` + Redis stack, evaluation suite, and Next.js 14 frontend in local workspace (`D:\\enterprise-agentic-rag`).",
      "Accurately marked as in active local verification prior to public GitHub publication.",
    ],
    repoNote:
      "Currently maintained as a local repository (`enterprise-agentic-rag`) undergoing integration verification prior to public GitHub release.",
    accentHex: "#B8A68E",
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projectsData.find((p) => p.id === slug);
}

export function getNextProject(slug: string): ProjectCaseStudy {
  const idx = projectsData.findIndex((p) => p.id === slug);
  if (idx === -1) return projectsData[0];
  return projectsData[(idx + 1) % projectsData.length];
}

export const timelineData: TimelineEntry[] = [
  {
    id: "timeline-2021",
    period: "2021",
    title: "Secondary School Education",
    institution: "SHKVPBR School",
    detail:
      "Completed secondary schooling with strong foundational focus in mathematics and science.",
    kind: "education",
    verifiedMetric: "79%",
  },
  {
    id: "timeline-2023",
    period: "2023",
    title: "Intermediate — MPC",
    institution: "Sri Chaitanya Junior College, Guntur",
    detail:
      "Completed higher secondary education in Mathematics, Physics, and Chemistry.",
    kind: "education",
    verifiedMetric: "88%",
  },
  {
    id: "timeline-2023-2027",
    period: "2023 – 2027",
    title: "B.Tech — Computer Science and Engineering",
    institution: "Kallam Haranadhareddy Institute of Technology (KHIT), JNTU",
    detail:
      "Pursuing undergraduate CSE coursework spanning Data Structures & Algorithms, DBMS, Computer Networks, OOP, Machine Learning, and Cloud Computing while building full-stack and Generative AI projects.",
    kind: "education",
    verifiedMetric: "CGPA 8.04 / 10 (Expected 2027)",
  },
  {
    id: "timeline-internships",
    period: "Undergraduate Track",
    title: "Verified Internships & Practical Training",
    institution: "APSCHE Virtual Internship · L4 Solutions · AI/ML Internship",
    detail:
      "Completed structured virtual and industry-aligned internships applying Python, software engineering practices, and machine learning workflows.",
    kind: "internship",
  },
  {
    id: "timeline-learning",
    period: "Continuous Learning",
    title: "Cloud, HCI & Applied AI Programs",
    institution: "Google Cloud · NPTEL · CodeTantra · CII",
    detail:
      "Completed specialized learning tracks across Google Cloud Generative AI, Google Cloud fundamentals, NPTEL Human-Computer Interaction, CodeTantra, and CII Applied Machine Learning and AI.",
    kind: "learning",
  },
];

export const credentialsData: CredentialItem[] = [
  {
    id: "apsche",
    title: "APSCHE Virtual Internship",
    program: "Andhra Pradesh State Council of Higher Education",
    category: "Virtual Internship",
    focus: "Applied software engineering and state-recognized technical skill development.",
    fileStatus: "placeholder",
    fileNote: "Certificate file pending upload (official scan/PDF not yet attached).",
  },
  {
    id: "gcp-genai",
    title: "Google Cloud Generative AI Learning Program",
    program: "Google Cloud",
    category: "Generative AI Track",
    focus: "Large language model concepts, prompt engineering, and cloud AI foundations.",
    fileStatus: "placeholder",
    fileNote: "Certificate file pending upload (official badge/PDF not yet attached).",
  },
  {
    id: "gcp-learning",
    title: "Google Cloud Learning Programs",
    program: "Google Cloud",
    category: "Cloud Computing",
    focus: "Google Cloud Platform core infrastructure, compute, and managed services.",
    fileStatus: "placeholder",
    fileNote: "Certificate file pending upload (official badge/PDF not yet attached).",
  },
  {
    id: "nptel-hci",
    title: "NPTEL Human-Computer Interaction",
    program: "NPTEL",
    category: "Academic Coursework",
    focus: "Human-centered interface design, usability evaluation, and interaction principles.",
    fileStatus: "placeholder",
    fileNote: "Certificate file pending upload (official PDF not yet attached).",
  },
  {
    id: "l4-solutions",
    title: "L4 Solutions Internship",
    program: "L4 Solutions",
    category: "Internship",
    focus: "Hands-on software development exposure and collaborative project execution.",
    fileStatus: "placeholder",
    fileNote: "Certificate file pending upload (official letter/PDF not yet attached).",
  },
  {
    id: "codetantra",
    title: "CodeTantra",
    program: "CodeTantra Technical Training",
    category: "Programming & Practice",
    focus: "Structured coding drills, problem-solving, and programming fundamentals.",
    fileStatus: "placeholder",
    fileNote: "Certificate file pending upload (official PDF not yet attached).",
  },
  {
    id: "aiml-internship",
    title: "AI/ML Internship",
    program: "AI / Machine Learning Track",
    category: "Internship",
    focus: "Practical machine learning workflows, model training, and data preparation.",
    fileStatus: "placeholder",
    fileNote: "Certificate file pending upload (official PDF not yet attached).",
  },
  {
    id: "cii-aiml",
    title: "CII Applied Machine Learning and AI",
    program: "Confederation of Indian Industry (CII)",
    category: "Applied AI Program",
    focus: "Industry-oriented applied machine learning and artificial intelligence principles.",
    fileStatus: "placeholder",
    fileNote: "Certificate file pending upload (official PDF not yet attached).",
  },
];
