// Every fact on the site lives here. Source: public résumé (main_public.tex) and public GitHub repos.

export const profile = {
  name: "Mansurbek Satarov",
  short: "Mansurbek",
  role: "Ph.D. researcher in trustworthy AI · University of Cincinnati",
  email: "sataromk@mail.uc.edu",
  github: "https://github.com/MansurPro",
  linkedin: "https://www.linkedin.com/in/mansurbek",
  cv: "/Mansurbek_Satarov_CV.pdf",
  location: "Cincinnati, OH",
};

export const runs = [
  { id: "top", label: "Bay" },
  { id: "research", label: "Research" },
  { id: "log", label: "Log" },
  { id: "rigs", label: "Rigs" },
  { id: "toolkit", label: "Toolkit" },
  { id: "contact", label: "Contact" },
];

export const research = [
  {
    area: "LLM and agent security",
    question: "How do language models and tool-using agents fail when someone is trying to make them fail?",
    methods: ["red-teaming", "adversarial evaluation", "tool-use attacks", "agent evaluation"],
  },
  {
    area: "Privacy-preserving and federated learning",
    question: "What leaks from training, even when the data never leaves the device?",
    methods: ["differential privacy", "federated learning", "Opacus", "Flower"],
  },
  {
    area: "Alignment and learning dynamics",
    question: "Where in training does unwanted behaviour form, and can we trace it back?",
    methods: ["RLHF", "PPO", "DPO", "LoRA / PEFT fine-tuning"],
  },
  {
    area: "Safety evaluation at scale",
    question: "How do we measure safety reproducibly, on real GPU infrastructure, not just on a slide?",
    methods: ["evaluation harnesses", "vLLM", "DeepSpeed", "reproducible pipelines"],
  },
];

export const log = [
  {
    from: "Jun 2026",
    to: "Present",
    role: "Research Assistant (part-time)",
    org: "Procter & Gamble, Digital Accelerator at UC",
    note: "Reproducible research and analysis workflows under data-governance, privacy and confidentiality requirements.",
  },
  {
    from: "Aug 2025",
    to: "Present",
    role: "Ph.D. Research Assistant",
    org: "University of Cincinnati · advised by Prof. Justin Zhan",
    note: "Leads doctoral research in trustworthy AI; designs large-scale training and evaluation experiments on GPU infrastructure; builds the harnesses, red-teaming suites and analysis pipelines other experiments run on.",
  },
  {
    from: "Jan 2026",
    to: "May 2026",
    role: "Teaching Assistant",
    org: "University of Cincinnati · Python, Machine Learning, Applied AI",
    note: "Led labs, graded programming and ML assignments, helped students debug models and read their behaviour.",
  },
  {
    from: "Dec 2023",
    to: "May 2025",
    role: "Research Assistant",
    org: "North American University Research Center",
    note: "Computer-vision and predictive-learning pipelines with PyTorch, CNNs, YOLO and ViT-Pose on 10K+ sample datasets.",
  },
  {
    from: "May 2023",
    to: "Aug 2025",
    role: "Software Engineer / Team Lead",
    org: "AiKYNETIX LLC",
    note: "Led delivery of ML-enabled Django and React systems; integrated YOLO / ViT-Pose inference; deployed containerised services on NVIDIA GPU servers.",
  },
];

export const education = [
  { years: "2025 – now", degree: "Ph.D., Computer Science", school: "University of Cincinnati", note: "Fully funded doctoral assistantship" },
  { years: "2022 – 2025", degree: "B.S., Computer Science (Software Engineering)", school: "North American University", note: "GPA 3.96 / 4.00 · $100,000 merit scholarship" },
];

const gh = (repo) => `https://github.com/MansurPro/${repo}`;

export const rigs = [
  {
    name: "Rustainer",
    year: "2026 – now",
    summary: "A Docker alternative written from scratch in Rust.",
    detail: "One static binary of 6–7 MiB, no daemon, 6x faster container start. Runs your images, Dockerfiles and Compose files, and the docker CLI and docker compose can drive it. Linux namespaces, cgroups, layered filesystems, image handling.",
    stack: ["Rust", "Linux namespaces", "cgroups", "OCI images"],
    repo: gh("rustainer"),
  },
  {
    name: "Multi-Agent Deep Research",
    year: "2026",
    summary: "Supervisor / worker agents that research a market and write the report.",
    detail: "LangGraph supervisor/worker orchestration with live search, structured extraction, source-quality scoring, deterministic report synthesis and resilient no-API fallback paths.",
    stack: ["LangGraph", "OpenAI", "Tavily", "Pydantic"],
    repo: gh("LangGraph-deep-research"),
  },
  {
    name: "Retail Intelligence Platform",
    year: "2026",
    summary: "End-to-end retail analytics: lifetime value, churn risk, basket associations.",
    detail: "Deployed platform for customer lifetime value, churn risk, basket associations, household search and interactive reporting, with a persistent SQL-backed dashboard cache.",
    stack: ["FastAPI", "React", "Azure SQL", "scikit-learn"],
    repo: gh("retail-intelligence-platform"),
    live: "https://retail-intelligence-platform.netlify.app",
  },
  {
    name: "Recommender Systems Security",
    year: "2026",
    summary: "Poisoning attacks on SVD and NMF recommenders.",
    detail: "Algebraic SVD, Surprise SVD and NMF, latent user similarity, and data-poisoning attacks that push recommendations where an attacker wants them.",
    stack: ["Python", "Surprise", "NumPy", "Big data"],
    repo: gh("recommender-systems"),
  },
  {
    name: "GCP College Inquiry Chatbot",
    year: "2026",
    summary: "A student inquiry app with a separately scoped, grounded Gemini assistant.",
    detail: "Cloud-deployable inquiry application plus a Gemini assistant with grounded responses and guardrails for free-text questions.",
    stack: ["FastAPI", "Gemini", "Google Cloud"],
    repo: gh("gcp-college-inquiry-chatbot"),
    live: "https://gcp-college-inquiry-chatbot-1034094343534.us-east5.run.app",
  },
  {
    name: "Snowflake Financial Analytics",
    year: "2026",
    summary: "Stock and FX time-series analysis, native to Snowflake.",
    detail: "Snowpark dashboard with windowed transformations, interactive filters and role-based sharing.",
    stack: ["Snowpark", "Streamlit", "Altair"],
    repo: gh("finance-economics-streamlit-snowflake"),
  },
  {
    name: "Prompt2Clip",
    year: "2024",
    summary: "Text-to-video generation on serverless GPUs.",
    detail: "Generates video clips from prompts with the Mochi model through Diffusers, running on Modal GPUs.",
    stack: ["Diffusers", "Mochi", "Modal"],
    repo: gh("Prompt2Clip"),
  },
  {
    name: "DocuParse",
    year: "2024",
    summary: "Multilingual PDF to clean Markdown.",
    detail: "Converts PDF documents into structured Markdown while keeping hallucinations and repetitions out of the output.",
    stack: ["Python", "OCR", "LLMs"],
    repo: gh("DocuParse"),
  },
];

export const toolkit = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "Rust", "C / C++", "Java", "SQL", "Bash"] },
  { group: "ML / LLM", items: ["PyTorch", "TensorFlow", "Hugging Face", "LoRA / PEFT", "vLLM", "RLHF · PPO · DPO", "RAG", "YOLO · ViT", "scikit-learn"] },
  { group: "Trustworthy AI", items: ["Red-teaming", "Adversarial evaluation", "Opacus", "Flower", "Agent evaluation"] },
  { group: "Systems / Cloud", items: ["Docker", "Kubernetes", "Linux", "NVIDIA GPUs", "DeepSpeed", "Modal", "Azure", "GCP", "Databricks", "Spark", "Snowflake"] },
  { group: "Web / Data", items: ["FastAPI", "Django", "React", "Next.js", "Node.js", "PostgreSQL", "MongoDB", "ChromaDB"] },
];

export const recognition = [
  "President, ACM Club — hackathons, AI workshops, student projects",
  "$100,000 merit scholarship, North American University",
  "Fully funded Ph.D., University of Cincinnati",
  "UTSA Hackathon 2023 · Rice Datathon 2023 · HackRice 2024 · TidalHack 2025",
];
