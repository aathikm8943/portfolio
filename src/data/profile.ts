// Single source of truth for all site content.
// Keep this in sync with the résumé (public/Aathi_Kesava_Moorthi_AI_Engineer_Resume.pdf).

export const profile = {
  name: "Aathi Kesava Moorthi P",
  shortName: "Aathi K M",
  role: "AI Engineer",
  focus: "LLM applications · RAG · Agentic AI · AI evaluation · LLMOps",
  location: "Chennai, India",
  timezone: "IST (UTC+5:30)",
  availability: "Open to global roles · Willing to relocate",
  email: "aathikm.official@gmail.com",
  resume: "/Aathi_Kesava_Moorthi_AI_Engineer_Resume.pdf",
  links: {
    linkedin: "https://www.linkedin.com/in/aathikm",
    github: "https://github.com/aathikm8943",
  },
  summary:
    "I build, evaluate and monitor production LLM systems for regulated life-science and enterprise teams. That includes retrieval over thousands of regulatory documents, multi-agent APIs with guardrails, and evaluation platforms that keep AI agents in check after they ship.",
};

export const metrics = [
  { value: "3+ yrs", label: "Building production LLM and data systems" },
  { value: "0.61 → 0.87", label: "RAGAS faithfulness on a 2,000+ document RAG platform" },
  { value: "11 agents", label: "Under continuous evaluation across 3 applications" },
  { value: "98%", label: "Less processing time with lab-workflow automation" },
];

export type Role = {
  company: string;
  title: string;
  context: string;
  period: string;
  location: string;
  points: string[];
};

export const experience: Role[] = [
  {
    company: "Greif",
    title: "AI Engineer",
    context: "AI evaluation & agentic systems",
    period: "Oct 2026 — Present",
    location: "Chennai, India",
    points: [
      "Built AgentProof, an evaluation platform that generates evals by severity and purpose and runs continuous batch testing and monitoring across 3 applications and 11 agents. It cut manual testing from 6 hours to 2 and sends automated weekly reports.",
      "Designed an evaluation framework for production agents that uses LLM-as-a-Judge, multi-turn follow-up testing, goal-completion checks and judge-rationale scoring.",
      "Implemented live end-to-end testing of agentic applications with pytest and headless Chromium over SSO-authenticated sessions.",
      "Prototyped internal AI tools on Azure Copilot and Azure AI Foundry, putting working demos in front of department leaders within 3–5 days.",
    ],
  },
  {
    company: "Zifo RnD Solutions",
    title: "Tech Solutions Analyst — AI Engineering",
    context: "AI & data engineering for life-science clients",
    period: "Jun 2023 — Oct 2026",
    location: "Chennai, India",
    points: [
      "Designed and deployed a production RAG platform over 2,000+ regulatory documents with hybrid search, reranking and role-based access control. It raised RAGAS faithfulness from 0.61 to 0.87 on a 500-question evaluation set.",
      "Shipped multi-agent systems with LangGraph and FastAPI, exposed as secure REST APIs with authenticated tool calling and containerised deployment.",
      "Engineered guardrails for LLM applications that handle regulated pharmaceutical data, covering PII redaction, prompt-injection and jailbreak defence, and input and output validation.",
      "Built evaluation and monitoring pipelines with RAGAS and LangFuse that track faithfulness, context recall, latency and hallucination across 500+ weekly inference traces.",
      "Encoded complex lab-data business rules in a FastAPI automation platform, cutting processing from 1.5 days to under 10 minutes across 500+ daily records.",
      "Built PySpark, Airflow and Iceberg pipelines on Azure and AWS that process 1.5 TB+ of genomics data at a 99.2% SLA with 35% lower latency.",
      "Led a GenAI upskilling programme for 12 engineers in Python, LangGraph and agentic AI, cutting onboarding time by 40%.",
    ],
  },
];

export type Project = {
  title: string;
  kind: string;
  summary: string;
  outcomes: string[];
  stack: string[];
  link?: { label: string; href: string };
  note?: string;
};

export const featured: Project[] = [
  {
    title: "AgentProof",
    kind: "AI evaluation platform · Greif",
    summary:
      "Continuous testing and monitoring for production AI agents. It generates evaluations by severity and purpose, runs them in batches and reports regressions before users notice them.",
    outcomes: [
      "3 applications and 11 agents under continuous evaluation",
      "Manual testing cut from 6 hours to 2 hours",
      "Automated weekly quality reports for stakeholders",
    ],
    stack: ["LLM-as-a-Judge", "Multi-turn testing", "pytest", "Headless Chromium", "SSO"],
    note: "Internal platform. Details available on request.",
  },
  {
    title: "Cooper Compass",
    kind: "Co-founder · IIT Bombay-incubated startup",
    summary:
      "An agentic document and email intelligence copilot for logistics. It extracts, classifies and routes shipping documents buried in unstructured email threads.",
    outcomes: [
      "2–5 s end-to-end latency for 20+ enterprise pilot users",
      "Job Number and Bill of Lading extraction cut from 2+ hours to 8 minutes",
      "Classify → validate → route agents orchestrated with LangGraph tool calling",
    ],
    stack: ["LangGraph", "OCR", "FastAPI", "Node.js", "Sentence Transformers", "OAuth 2.0", "Docker", "LangFuse"],
    link: { label: "coopercompass.com", href: "https://coopercompass.com" },
  },
  {
    title: "vLLM Inference & Fine-tuning",
    kind: "LLM serving & domain adaptation",
    summary:
      "A benchmarked LLM serving setup on vLLM with continuous batching, paired with a domain fine-tune of a small open-source model on curated healthcare data.",
    outcomes: [
      "Higher GPU utilisation and throughput under concurrent load",
      "700-sample curated healthcare dataset",
      "+30% accuracy over the base model on a held-out set (LoRA / QLoRA)",
    ],
    stack: ["vLLM", "PyTorch", "Hugging Face", "PEFT", "LoRA / QLoRA", "FastAPI", "Docker"],
    link: { label: "Source on GitHub", href: "https://github.com/aathikm8943/inference_engineering" },
  },
  {
    title: "FinnGen Analytics Agent",
    kind: "Agentic AI × data engineering",
    summary:
      "A natural-language analytics agent over FinnGen GWAS data that answers questions about phenotypes, variants and genes with a LangGraph workflow on top of a DuckDB query layer.",
    outcomes: [
      "Router-based tool selection",
      "Deterministic fallback path keeps core queries correct if the LLM is unavailable",
    ],
    stack: ["LangGraph", "LangChain", "DuckDB", "OpenAI API", "Python"],
    link: { label: "Source on GitHub", href: "https://github.com/aathikm8943/finngen_data_ai_agent" },
  },
];

export const archive = [
  {
    title: "Multi-Agent RAG System",
    area: "RAG",
    stack: "LangChain · OpenAI API",
    href: "https://github.com/aathikm8943/multi-agent-rag",
  },
  {
    title: "Agentic RAG Pipeline",
    area: "RAG",
    stack: "LangChain · FAISS · Streamlit",
    href: "https://github.com/aathikm8943/AgenticRAG-pipeline",
  },
  {
    title: "Model Context Protocol (MCP) Server",
    area: "Agents",
    stack: "Python · MCP · FastAPI",
    href: "https://github.com/aathikm8943/simple-mcp-server-setup-and-exploration",
  },
  {
    title: "Document QA Chatbot",
    area: "RAG",
    stack: "LangChain · OpenAI API · Streamlit",
    href: "https://github.com/aathikm8943/QA-chatbot-using-RAG",
  },
  {
    title: "Retinal OCT Image Classification",
    area: "Medical imaging",
    stack: "TensorFlow · VGG16 · InceptionV3",
    href: "https://github.com/aathikm/OCT-optical-coherence-tomography---Classification",
  },
  {
    title: "Car Sales ETL & Analytics Pipeline",
    area: "Data engineering",
    stack: "Python · SQL · Pandas",
    href: "https://github.com/aathikm8943/car_sales",
  },
];

export const expertise = [
  {
    area: "LLMs & Agents",
    items: ["LangGraph", "LangChain", "MCP", "OpenAI API", "Anthropic API", "Tool calling", "Multi-agent systems", "Agent memory (Mem0, Redis)"],
  },
  {
    area: "RAG & Search",
    items: ["Hybrid retrieval", "Reranking", "Embeddings", "Cross-encoders", "FAISS", "Azure AI Search", "OCR document intelligence"],
  },
  {
    area: "Evaluation & LLMOps",
    items: ["LLM-as-a-Judge", "Agent evaluation", "RAGAS", "LangFuse", "MLflow", "Weights & Biases", "pytest"],
  },
  {
    area: "AI Safety",
    items: ["Guardrails", "PII redaction", "Prompt-injection defence", "Output validation", "Hallucination detection"],
  },
  {
    area: "Fine-tuning & Serving",
    items: ["PyTorch", "Transformers", "PEFT", "LoRA / QLoRA", "vLLM", "Continuous batching"],
  },
  {
    area: "Backend & Data",
    items: ["Python", "TypeScript", "SQL", "FastAPI", "Node.js", "OAuth 2.0 / SSO", "PySpark", "Airflow", "Iceberg", "dbt", "DuckDB"],
  },
  {
    area: "Cloud & DevOps",
    items: ["Azure OpenAI", "AI Foundry", "Databricks", "AWS (S3, Lambda, Glue, EMR)", "Docker", "GitHub Actions"],
  },
];

export const education = {
  degree: "B.E. Biomedical Engineering",
  school: "Dr N.G.P Institute of Technology, Coimbatore (Anna University)",
  period: "2019 — 2023",
  detail: "CGPA 8.89 / 10",
};

export const certifications = [
  { name: "GenAI Engineering with LLMs Specialization", issuer: "IBM · Coursera", year: "2024" },
  { name: "GenAI Specialization for Data Engineering", issuer: "IBM · Coursera", year: "2024" },
  { name: "Machine Learning in Production (MLOps)", issuer: "DeepLearning.AI", year: "2023" },
];
