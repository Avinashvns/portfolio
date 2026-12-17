/* ============================================================
   All site content lives here. To add something new, edit only this file.
   - New project      -> add an object to `projects` (pick a category)
   - New Flutter app  -> same, with category "mobile" and a playStore link
   - New learning     -> edit `learning` (now / done / next)
   - New activity     -> add an entry at the top of `activity`
   - Social links     -> fill `social`; empty ones stay hidden
   ============================================================ */
const GITHUB = "https://github.com/Avinashvns";

window.PORTFOLIO = {
  name: "Avinash Singh",
  role: "Generative AI & Agentic AI Engineer",
  intro:
    "I build LLM applications that answer from retrieved context: RAG pipelines, agent workflows with LangGraph and MCP, and the FastAPI backends that serve them. MCA graduate with a software development background.",
  email: "avisinghone@gmail.com",
  // Square photo in assets/img/, e.g. "assets/img/avinash.jpg". Empty hides it.
  photo: "assets/img/avinash.webp",
  status: "Open to GenAI and Agentic AI roles and internships",
  contactLine: "I am open to Generative AI and Agentic AI engineering roles and internships. The fastest way to reach me is email.",

  // Profile links. Fill in the empty ones and they appear everywhere automatically.
  social: {
    github: GITHUB,
    linkedin: "https://www.linkedin.com/in/avinash-singh-180340203/",
    youtube: "",
    instagram: "",
    facebook: ""
  },
  resume: "Avinash_GenAI_Final_2026.pdf", // keep the PDF in this folder

  // Hero project search. It really searches the projects below (TF-IDF in the browser),
  // so new projects become searchable automatically. These are only the starting queries.
  search: {
    query: "RAG with FAISS",
    suggestions: ["RAG with FAISS", "Multi-agent", "AWS", "Flutter game"]
  },

  // category: "genai" | "ml" (Projects page) | "mobile" | "game" (Mobile apps & games page)
  // flow: pipeline steps drawn as a diagram, in order: ["Step", "short note"]; add "key" as a third value to highlight one
  // parts: same, but for capabilities that have no order (no arrows)
  // glyph (apps only): music | weather | house | image | maze | bird | phone
  // Links per project (all optional): github, demo, playStore, youtube, caseStudy
  projects: [
    {
      title: "ResumeIntel AI",
      category: "genai",
      type: "Agentic RAG",
      featured: true,
      summary:
        "A resume-to-job analysis app that extracts PDF content, structures the candidate profile and compares skills and experience against job requirements.",
      points: [
        "Sentence-transformer embeddings and FAISS Top-K retrieval supply relevant context to the LLM",
        "A LangGraph agent answers questions about a resume through an MCP search tool, behind a FastAPI backend and Next.js UI",
        "Backend covered by Pytest tests"
      ],
      flow: [
        ["Resume PDF", "Text extraction"],
        ["Chunks", "MiniLM embeddings"],
        ["FAISS index", "One per resume"],
        ["MCP search tool", "Top 4 chunks", "key"],
        ["Local LLM", "Resume context only"],
        ["Answer", "With page sources"]
      ],
      // Diagrams on the case study page (resumeintel.html)
      caseFlows: [
        {
          title: "Score a resume against a job",
          text: "The LLM is used only to read. Everything after extraction is deterministic code.",
          flow: [
            ["Resume PDF", "Text extraction"],
            ["Resume profile", "Skills and experience"],
            ["Job description", "LLM, five typed fields"],
            ["Matching", "Aliases and exact terms", "key"],
            ["Score", "70% skills, 30% experience"],
            ["Advice", "Built from the gaps"]
          ]
        },
        {
          title: "Ask a question about a resume",
          text: "A three-step LangGraph agent: check the question, retrieve through MCP, answer from that context. Available through the API; the interface covers scoring.",
          flow: [
            ["Question", "Checked first"],
            ["LangGraph agent", "Carries the state"],
            ["MCP tool", "search_resume"],
            ["FAISS", "Top 4 chunks", "key"],
            ["Qwen3 4B", "Resume context only"],
            ["Answer", "Chunk and page sources"]
          ]
        }
      ],
      // Real screenshots appear on the case study page: shots: [["assets/img/resumeintel-1.png", "What it shows"]]
      stack: ["Python", "FastAPI", "LangGraph", "MCP", "FAISS", "Next.js"],
      github: "https://github.com/Avinashvns/ResumeIntel-AI", updated: "2026-08", demo: "", youtube: "", caseStudy: "resumeintel.html"
    },
    {
      title: "Nexus AI",
      category: "genai",
      type: "Multi-agent platform",
      featured: true,
      flow: [
        ["Planner", "Plans the task"],
        ["Search", "Finds sources"],
        ["Retrieval", "FAISS + embeddings", "key"],
        ["Reasoning", "Works the answer"],
        ["Critic", "Reviews the draft"],
        ["Writer", "Final response"]
      ],
      summary: "A modular multi-agent AI platform built from scratch. It orchestrates LLMs, agents, tools, retrieval and memory without relying on LangChain, LangGraph, CrewAI or AutoGen.",
      points: [
        "Planner, Search, Retrieval, Reasoning, Critic and Writer agents share one workflow state",
        "Custom workflow engine with retries, execution history and persistent status",
        "Custom RAG with PyMuPDF, Sentence Transformers and FAISS, plus persistent memory",
        "JWT authentication with Argon2 password hashing and user-scoped data"
      ],
      stack: ["Python","Ollama","FAISS","Sentence Transformers","SQLAlchemy","JWT"],
      github: "https://github.com/Avinashvns/nexus-ai", updated: "2026-07",
      demo: "",
      youtube: "",
      caseStudy: ""
    },
    {
      title: "Relay: research-paper assistant",
      category: "genai",
      type: "Citation-aware RAG",
      featured: true,
      summary: "A Python research-paper assistant with citation-aware retrieval, Groq model calls and load testing.",
      points: ["Retrieval that keeps track of citations","Groq-hosted model calls","Load tested to check behaviour under traffic"],
      stack: ["Python","Groq","Retrieval","Load testing"],
      github: "https://github.com/Avinashvns/the-relay-assignment", updated: "2026-11",
      demo: "",
      youtube: "",
      caseStudy: ""
    },
    {
      title: "GitHub Engineering Agent",
      category: "genai",
      type: "Agentic AI",
      featured: false,
      parts: [
        ["Repo analysis", "Understands the code"],
        ["Code review", "AI-assisted reviews"],
        ["Bug detection", "Finds likely defects"],
        ["Docs generator", "Writes documentation"],
        ["Test generator", "Unit tests"],
        ["RAG + MCP", "LangGraph agents"]
      ],
      summary: "An agentic AI platform for GitHub repository analysis, code review, debugging, documentation and test generation. Under development.",
      points: [
        "Repository analysis, AI code review, bug detection, documentation and unit-test generation",
        "LangGraph multi-agent system with RAG and MCP integration",
        "FastAPI backend with PostgreSQL, Redis, FAISS and Docker"
      ],
      stack: ["FastAPI","LangChain","LangGraph","PostgreSQL","Redis","FAISS","Docker"],
      github: "https://github.com/Avinashvns/GitHub-Engineering-Agent", updated: "2026-08",
      demo: "",
      youtube: "",
      caseStudy: ""
    },
    {
      title: "AI Documentary Studio",
      category: "genai",
      type: "LLM agents",
      featured: false,
      summary: "A production AI system that creates documentary videos automatically from a topic. Under development.",
      points: [
        "Topic in, documentary video out",
        "Driven by LLMs and AI agents, built with LangChain"
      ],
      stack: ["Python","LangChain","LLM agents"],
      github: "https://github.com/Avinashvns/AI-Documentary-Studio", updated: "2026-08",
      demo: "",
      youtube: "",
      caseStudy: ""
    },
    {
      title: "LLM Training Framework",
      category: "genai",
      type: "LLM internals",
      featured: false,
      summary: "A production-style LLM training framework built from scratch with PyTorch.",
      points: ["Tokenizer training and dataset pipelines","Transformer architecture, distributed training, evaluation and inference"],
      stack: ["Python","PyTorch","Transformers"],
      github: "https://github.com/Avinashvns/llm-training-framework", updated: "2026-06",
      demo: "",
      youtube: "",
      caseStudy: ""
    },
    {
      title: "Sensor Fault Detection",
      category: "ml",
      type: "Machine learning",
      featured: false,
      summary: "An end-to-end ML system that detects sensor faults, served through an API and deployed to the cloud.",
      points: [
        "EDA and feature engineering; Random Forest and XGBoost classifiers (90% accuracy)",
        "Flask REST API, deployed with AWS, Docker and CI/CD"
      ],
      flow: [
        ["Sensor data", "EDA, features"],
        ["Models", "Random Forest, XGBoost", "key"],
        ["Flask REST API", "Serves predictions"],
        ["Docker", "Containerised"],
        ["AWS + CI/CD", "Deployed, automated"]
      ],
      stack: ["Pandas", "NumPy", "XGBoost", "Flask", "Docker", "AWS"],
      github: "https://github.com/Avinashvns/sensorfaultdetection", updated: "2026-05", demo: "", youtube: "", caseStudy: ""
    },
    {
      title: "Phishing Website Detection",
      category: "ml",
      type: "Machine learning",
      featured: false,
      summary: "A model and web app that classifies websites as phishing or safe.",
      points: [
        "Gaussian Naive Bayes, XGBoost and Logistic Regression (88% accuracy)",
        "Flask app deployed with Render, AWS S3 and Docker"
      ],
      flow: [
        ["Website features", "Labelled data"],
        ["Models", "GNB, XGBoost, LogReg", "key"],
        ["Flask app", "Classifies a site"],
        ["Docker", "Containerised"],
        ["Render + S3", "Hosted, AWS S3"]
      ],
      stack: ["Scikit-learn", "XGBoost", "Flask", "Render", "S3", "Docker"],
      github: "https://github.com/Avinashvns/phishing-classifier", updated: "2026-04", demo: "", youtube: "", caseStudy: ""
    },
    {
      title: "AI Model Hub",
      category: "ml",
      type: "Machine learning",
      featured: false,
      summary: "A full-stack machine learning project with several models behind a Flask API, used by Flutter and React clients for real-time predictions.",
      points: ["Multiple models served through one Flask API","Flutter and React front ends for live predictions"],
      stack: ["Python","Flask","Flutter","React"],
      github: "https://github.com/Avinashvns/AI_Model_Hub", updated: "2026-03",
      demo: "",
      youtube: "",
      caseStudy: ""
    },
    {
      title: "ML From Scratch",
      category: "ml",
      type: "Machine learning",
      featured: false,
      summary: "Popular machine learning algorithms implemented from first principles in pure Python, with a Streamlit app to explore them.",
      points: ["Algorithms built mathematically, without scikit-learn","Streamlit interface to learn how each works"],
      stack: ["Python","Streamlit","NumPy"],
      github: "https://github.com/Avinashvns/ml-from-scratch", updated: "2026-05",
      demo: "",
      youtube: "",
      caseStudy: ""
    },
    {
      title: "Dj Banaras", glyph: "music",
      category: "mobile",
      type: "Flutter",
      featured: false,
      summary: "A booking app for Dj Banaras.",
      points: ["Built with Flutter and Dart"],
      stack: ["Flutter","Dart"],
      playStore: "",
      github: "https://github.com/Avinashvns/djbanaras", updated: "2024-04",
      demo: "",
      youtube: "",
      caseStudy: ""
    },
    {
      title: "Maya Weather", glyph: "weather",
      category: "mobile",
      type: "Flutter",
      featured: false,
      summary: "A weather app with GetX state management.",
      points: ["Built with Flutter and GetX"],
      stack: ["Flutter","Dart","GetX"],
      playStore: "",
      github: "https://github.com/Avinashvns/mayaweather", updated: "2024-04",
      demo: "",
      youtube: "",
      caseStudy: ""
    },
    {
      title: "Room Rent App", glyph: "house",
      category: "mobile",
      type: "Flutter",
      featured: false,
      summary: "A room rent app (Surevih Room).",
      points: ["Built with Flutter and Dart"],
      stack: ["Flutter","Dart"],
      playStore: "",
      github: "https://github.com/Avinashvns/surevihroom", updated: "2023-12",
      demo: "",
      youtube: "",
      caseStudy: ""
    },
    {
      title: "Image Compressor & Resizer", glyph: "image",
      category: "mobile",
      type: "Flutter",
      featured: false,
      summary: "A utility app for compressing and resizing images.",
      points: ["Built with Flutter and Dart"],
      stack: ["Flutter","Dart"],
      playStore: "",
      github: "https://github.com/Avinashvns/imagecompressorandresizer", updated: "2024-04",
      demo: "",
      youtube: "",
      caseStudy: ""
    },
    {
      title: "Maze Runner", glyph: "maze",
      category: "game",
      type: "Flutter",
      featured: false,
      summary: "A maze puzzle game.",
      points: ["Built with Flutter and Dart"],
      stack: ["Flutter","Dart"],
      playStore: "",
      github: "https://github.com/Avinashvns/mazerunner", updated: "2024-04",
      demo: "",
      youtube: "",
      caseStudy: ""
    },
    {
      title: "Bird Fly", glyph: "bird",
      category: "game",
      type: "Flutter",
      featured: false,
      summary: "A bird flying game.",
      points: ["Built with Flutter and Dart"],
      stack: ["Flutter","Dart"],
      playStore: "",
      github: "https://github.com/Avinashvns/game", updated: "2023-12",
      demo: "",
      youtube: "",
      caseStudy: ""
    }
    // Template for a Flutter app on the Play Store (remove the // to use it):
    // , {
    //   title: "My Flutter App", category: "mobile", type: "Flutter", featured: true,
    //   summary: "What the app does, in one or two sentences.",
    //   points: ["Firebase Authentication and Firestore", "REST API integration"],
    //   stack: ["Flutter", "Dart", "Firebase"],
    //   playStore: "https://play.google.com/store/apps/details?id=YOUR.APP.ID",
    //   github: GITHUB, youtube: "", demo: "", caseStudy: ""
    // }
  ],

  // The Skills & learning page. Edit these lists whenever your focus changes.
  learning: {
    now: [
      { title: "Multi-agent systems", note: "Building platforms where several AI agents cooperate, from scratch.", topics: ["Nexus AI", "LangGraph", "Agent workflows"] },
      { title: "Citation-aware RAG", note: "Retrieval that can point back to its sources, with load testing.", topics: ["Retrieval", "Groq", "Load testing"] },
      { title: "LLM internals", note: "Training a transformer end to end: tokenizer, data pipeline, training, inference.", topics: ["PyTorch", "Transformers", "Evaluation"] }
    ],
    done: [
      "Python, FastAPI and Pydantic backends",
      "RAG with sentence-transformers and FAISS",
      "Classic ML: Random Forest, XGBoost, Scikit-learn",
      "Flutter, Firebase Authentication and Firestore",
      "Node.js REST APIs",
      "Docker, AWS and CI/CD basics",
      "Data Science with Generative AI (PW Skills)"
    ],
    next: ["LLM evaluation frameworks", "Fine-tuning open models", "Deploying LLM apps at scale"]
  },

  skills: {
    "Generative AI & RAG": ["LLM applications", "LangChain", "RAG", "Sentence-transformers", "FAISS", "Semantic search"],
    "Agentic AI": ["LangGraph", "Model Context Protocol (MCP)", "Tool integration", "Agentic workflows"],
    "Backend & testing": ["FastAPI", "Pydantic", "REST APIs", "Flask", "Pytest"],
    "ML & data": ["Scikit-learn", "XGBoost", "Random Forest", "Pandas", "NumPy"],
    "Languages": ["Python", "JavaScript", "TypeScript"],
    "Tools & deployment": ["Git", "GitHub", "Docker", "AWS", "CI/CD", "Ollama"]
  },

  // Optional writing. Leave [] to hide. Example:
  // { date: "2026-12-20", type: "Case study", title: "How ResumeIntel retrieves resume context", text: "FAISS Top-K and what I measured.", link: "https://..." }
  notes: [],

  // type: "Learning" | "Project" | "Certification" | "Post" | "Achievement"
  activity: [
    { date: "2026-11-10", type: "Project", title: "Updated Relay, a research-paper assistant", text: "Citation-aware retrieval, Groq model calls and load testing.", link: "https://github.com/Avinashvns/the-relay-assignment" },
    { date: "2026-08-07", type: "Project", title: "Updated GitHub Engineering Agent", text: "FastAPI, LangChain, LangGraph, PostgreSQL, Redis and FAISS.", link: "https://github.com/Avinashvns/GitHub-Engineering-Agent" },
    { date: "2026-07-15", type: "Project", title: "Updated Nexus AI, a multi-agent platform", text: "Production-style multi-agent AI platform built from scratch.", link: "https://github.com/Avinashvns/nexus-ai" },
    { date: "2026-09-01", type: "Certification", title: "Completed Data Science with Generative AI (PW Skills)", text: "Finished the Sep 2025 – Sep 2026 program.", link: "" },
    { date: "2026-06-01", type: "Project", title: "Built ResumeIntel AI", text: "Agentic RAG with LangGraph, MCP, FastAPI and Next.js.", link: "https://github.com/Avinashvns/ResumeIntel-AI" }
  ],

  experience: [
    {
      role: "Flutter Developer Intern", org: "Solopacker Private Limited", period: "Apr 2024 – Sep 2024",
      points: ["Built interactive mobile interfaces with Flutter widgets", "Implemented Firebase Authentication and Firestore CRUD", "Integrated 5+ REST APIs"]
    },
    {
      role: "Software Development Engineer", org: "Pettle Pet Services Pvt. Ltd.", period: "Feb 2023 – Aug 2023",
      points: ["Built responsive UI components with JavaScript frameworks", "Developed Node.js backend services and REST APIs", "Integrated Firebase Auth; resolved CORS issues"]
    }
  ],
  education: [
    { title: "Master of Computer Applications (MCA)", org: "Madan Mohan Malaviya University of Technology, Gorakhpur", period: "2019 – 2022" },
    { title: "Bachelor of Computer Applications (BCA)", org: "Raj School of Management System, Varanasi", period: "2015 – 2018" },
    { title: "Data Science with Generative AI", org: "PW Skills (Physics Wallah) · Certificate", period: "Sep 2025 – Sep 2026", link: "https://drive.google.com/file/d/1VOhtjIg0BGip6a2PNK1zP5swzIA8lGmJ/view?usp=drive_link" }
  ]
};
