const PROFILE = {
  name: "Yashasvi Jadav",
  initials: "YJ",
  headline: "Software Engineer — Systems, Backend & Applied AI",
  subheadline:
    "B.Tech ICT at DA-IICT building fault-tolerant backend systems, high-throughput data pipelines, and production ML/NLP applications.",
  university: "DA-IICT (Dhirubhai Ambani Institute of Information and Communication Technology)",
  degree: "B.Tech in Information & Communication Technology (ICT)",
  email: "yashasviijadav@gmail.com",
  github: "https://github.com/YashasviJadav03",
  linkedin: "https://www.linkedin.com/in/yashasvi-jadav/",
  avatar: "https://avatars.githubusercontent.com/u/177905266?v=4",
  competitive: [
    {
      platform: "LeetCode",
      rank: "Knight",
      rating: "1872",
      detail: "Max Contest Rating"
    },
    {
      platform: "Codeforces",
      rank: "Specialist",
      rating: "1415",
      detail: "Max Contest Rating"
    }
  ],
  highlights: [
    { value: "8", label: "Curated Flagship Projects" },
    { value: "1872", label: "LeetCode Max (Knight)" },
    { value: "1415", label: "Codeforces (Specialist)" },
    { value: "4", label: "Live Production Demos" }
  ]
};

const PROJECTS = [
  // ---- SDE & DISTRIBUTED SYSTEMS (4) ----
  {
    id: "opspulse",
    title: "OpsPulse",
    subtitle: "Multi-Tenant Uptime Monitoring & Incident SaaS",
    category: "sde",
    categoryLabel: "SDE & Systems",
    year: "2026",
    metric: "Java 21 Virtual Threads • Hibernate @TenantId • pgvector RAG",
    summary:
      "Microservices SaaS platform delivering strict multi-tenant isolation, concurrent HTTP health probing, RabbitMQ event pipelines, and tenant-grounded runbook retrieval.",
    problem:
      "Incident management platforms risk cross-tenant data leakage and leave on-call engineers searching fragmented runbooks manually during outages.",
    architecture: [
      "Spring Cloud Gateway centralizes JWT verification, token-bucket rate limiting, and tenant header injection.",
      "Shared-schema multi-tenancy enforced via Hibernate 6 @TenantId with Flyway versioned migrations.",
      "Checker service runs concurrent HTTP probes using Java 21 Virtual Threads with Semaphore backpressure.",
      "RabbitMQ topic exchanges with Dead Letter Queues decouple check telemetry from webhook and email dispatch.",
      "AI service chunks Markdown runbooks (~500 chars) and performs tenant-filtered cosine search in PostgreSQL pgvector."
    ],
    stack: [
      "Java 21",
      "Spring Boot 3.3",
      "Spring Cloud Gateway",
      "PostgreSQL + pgvector",
      "RabbitMQ",
      "Hibernate 6"
    ],
    githubUrl: "https://github.com/YashasviJadav03/OpsPulse",
    liveUrl: null,
    docsUrl: null
  },
  {
    id: "liveboard",
    title: "LiveBoard",
    subtitle: "High-Throughput Real-Time Ranked Leaderboard Engine",
    category: "sde",
    categoryLabel: "SDE & Systems",
    year: "2026",
    metric: ">430 req/s • 0.00% Error Rate • 86 Passing Tests",
    summary:
      "Distributed ranking engine using Redis Sorted Sets and 64-bit composite scores for O(log N) deterministic FIFO tie-breaking, targeted WebSocket pushes, and full observability.",
    problem:
      "High-concurrency leaderboards face tie-breaking inconsistencies, relational lock contention, and broadcast storms under frequent score updates.",
    architecture: [
      "Composite score encoding (actual_score * 1e10 + (1e10 - timestamp)) guarantees deterministic FIFO ordering in Redis Sorted Sets.",
      "Sub-millisecond ZREVRANGE and ZREVRANK lookups across All-Time, Daily, Weekly, Regional, and Friends windows.",
      "Redis Pub/Sub fans out targeted rank_change and displaced WebSocket updates while PostgreSQL 15 keeps an async audit ledger.",
      "Instrumented with Prometheus (/metrics p50/p95/p99 histograms), Grafana dashboards, Docker Compose, and Kubernetes manifests."
    ],
    stack: [
      "Python 3.12",
      "FastAPI",
      "Redis",
      "PostgreSQL 15",
      "WebSockets",
      "Prometheus & Grafana",
      "Kubernetes"
    ],
    githubUrl: "https://github.com/YashasviJadav03/LiveBoard",
    liveUrl: "https://liveboard-1.onrender.com",
    docsUrl: "https://liveboard-1arv.onrender.com/docs"
  },
  {
    id: "quilldb",
    title: "QuillDB",
    subtitle: "Columnar SQL Query Engine in Rust",
    category: "sde",
    categoryLabel: "SDE & Systems",
    year: "2026",
    metric: "1,024-Row Batched Volcano Engine • Criterion Benchmarks",
    summary:
      "In-memory columnar SQL engine built from scratch in Rust featuring a hand-rolled lexer, recursive-descent AST parser, Volcano iterator operators, and predicate pushdown.",
    problem:
      "Naive row-by-row SQL interpreters suffer excessive heap allocations, repeated cloning, and poor cache locality on analytical scans.",
    architecture: [
      "Columnar in-memory layout storing typed vectors (Int, Float, Text, Bool) ingested directly from CSV.",
      "Zero-dependency lexer and recursive-descent parser constructing typed Query ASTs with GROUP BY and ORDER BY support.",
      "Pull-based Volcano iterator pipeline (ScanOp, FilterOp, AggregateOp, SortOp, ProjectOp) processing 1,024-row batches.",
      "Predicate pushdown evaluates WHERE filters during scan time before materializing tuples, benchmarked via Criterion on 1K–100K rows."
    ],
    stack: ["Rust (2021)", "Columnar Storage", "Volcano Model", "SQL Parser", "Criterion"],
    githubUrl: "https://github.com/YashasviJadav03/QuillDB",
    liveUrl: null,
    docsUrl: null
  },
  {
    id: "dse-fault-sim",
    title: "Fault Simulation DSE",
    subtitle: "C++17 Digital VLSI Fault Simulation & Compaction Engine",
    category: "sde",
    categoryLabel: "SDE & Systems",
    year: "2026",
    metric: "Up to 18.8× Speedup (64-bit Parallel Pattern Simulation)",
    summary:
      "High-performance C++17 framework implementing and benchmarking Serial, 64-bit Parallel Pattern, and Concurrent fault simulation engines with Verilog netlist parsing.",
    problem:
      "Gate-level single stuck-at fault simulation scales poorly on large digital circuits without topological ordering, fault collapsing, and bit-level parallelism.",
    architecture: [
      "Structural Verilog netlist parser with multi-fanout support and Kahn's topological sorting for reconvergent fanouts.",
      "Equivalence and dominance (Checkpoint Theorem) fault collapsing removes indistinguishable fault sites prior to simulation.",
      "64-bit Parallel Pattern Fault Simulator (PPFS) packs 64 vectors into uint64_t words for bitwise evaluation (up to 18.8× speedup).",
      "Concurrent Fault Simulator (CFS) propagates localized fault lists, paired with reverse test vector compaction preserving 100% fault coverage."
    ],
    stack: ["C++17", "Bitwise Parallelism", "Kahn's Algorithm", "Verilog Parser", "VLSI CAD"],
    githubUrl: "https://github.com/YashasviJadav03/DSE-of-Fault-Simulation-Algorithms",
    liveUrl: null,
    docsUrl: null
  },

  // ---- AI / ML & DATA (4) ----
  {
    id: "hinglish-intent",
    title: "Hinglish Intent Classifier",
    subtitle: "PEFT LoRA Transformer for Code-Mixed Voice-Agent NLU",
    category: "aiml",
    categoryLabel: "AI / ML & Data",
    year: "2026",
    metric: "Zero-Leakage Group Split • OOD ASR Benchmark • LoRA",
    summary:
      "Production NLP microservice classifying Romanized Hindi-English customer transcripts, built with zero-leakage base_id splitting, OOD evaluation, and confidence fallback.",
    problem:
      "Monolingual intent classifiers degrade sharply on code-mixed Hinglish speech due to phonetic spelling variants, ASR noise, and pre-split augmentation leakage.",
    architecture: [
      "Partitioned 840 base utterances by base_id before applying isolated training augmentation (4,704 train samples), leaving val/test clean.",
      "Automated CI gates verify zero base_id overlap between splits and enforce macro-F1 verification thresholds.",
      "Benchmarked TF-IDF classical baselines against DistilBERT + PEFT LoRA on both In-Domain and noisy Out-of-Distribution ASR corpora.",
      "Containerized FastAPI inference service with configurable confidence fallback (< 0.60) for ambiguous utterances."
    ],
    stack: [
      "PyTorch",
      "DistilBERT",
      "HuggingFace PEFT (LoRA)",
      "FastAPI",
      "Docker",
      "GitHub Actions"
    ],
    githubUrl: "https://github.com/YashasviJadav03/Hinglish-Intent-Classifier",
    liveUrl: "https://hinglish-intent-classifier.onrender.com/",
    docsUrl: "https://hinglish-intent-classifier.onrender.com/docs"
  },
  {
    id: "deskmate",
    title: "DeskMate",
    subtitle: "Multi-Agent RAG & Tool-Calling Resolution System",
    category: "aiml",
    categoryLabel: "AI / ML & Data",
    year: "2026",
    metric: "LangGraph StateGraph • ChromaDB Vector RAG • Trace Logging",
    summary:
      "Customer support intelligence system using LangGraph to route informational queries to ChromaDB RAG and operational requests to schema-guided tool execution with telemetry.",
    problem:
      "Monolithic LLM prompts blur policy retrieval with side-effecting tool calls and offer no execution observability for debugging failures.",
    architecture: [
      "LangGraph StateGraph router classifies incoming requests into informational vs. actionable execution paths.",
      "Retrieval Agent embeds policy docs with sentence-transformers (all-MiniLM-L6-v2) into ChromaDB for cosine similarity search.",
      "Action Agent invokes typed tools (order lookup, complaint logging, confirmation emails) via a provider-agnostic LLM interface (Gemini / local).",
      "FastAPI + Pydantic v2 gateway records full execution traces and latency metrics in SQLite for the React 19 observability panel."
    ],
    stack: [
      "LangGraph",
      "ChromaDB",
      "sentence-transformers",
      "FastAPI",
      "Google Gemini",
      "React 19"
    ],
    githubUrl: "https://github.com/YashasviJadav03/DeskMate",
    liveUrl: null,
    docsUrl: null
  },
  {
    id: "trust-scoring",
    title: "Context-Aware Trust Scoring",
    subtitle: "Weak-Supervision Fake Review Detection & Ranking",
    category: "aiml",
    categoryLabel: "AI / ML & Data",
    year: "2026",
    metric: "Precision@10: 100% (+25%) • Spearman: 0.93 • R²: 0.84",
    summary:
      "Data-driven ranking pipeline detecting manipulated reviews via 27 behavioral, linguistic, and temporal features combined with weak supervision and Bayesian averaging.",
    problem:
      "Naive average ratings and review counts are easily manipulated by coordinated fake review bursts, distorting product rankings.",
    architecture: [
      "Engineered 27 behavioral, linguistic, and temporal features capturing review timing, sentiment consistency, and reviewer patterns.",
      "Generated continuous pseudo-labels through weak supervision to train regression-based trust scoring models.",
      "Aggregated review-level trust scores into product rankings via Bayesian averaging, outperforming baseline Precision@10 by +25%."
    ],
    stack: [
      "Python",
      "Scikit-Learn",
      "Pandas",
      "Bayesian Ranking",
      "Feature Engineering",
      "Streamlit"
    ],
    githubUrl: "https://github.com/YashasviJadav03/Context_Aware_Trust_Scoring_Recommendation",
    liveUrl: "https://trust-scoring-system.streamlit.app/",
    docsUrl: null
  },
  {
    id: "churn-prediction",
    title: "Customer Churn Prediction",
    subtitle: "Explainable XGBoost Retention & ROI Modeling",
    category: "aiml",
    categoryLabel: "AI / ML & Data",
    year: "2026",
    metric: "7,043 Accounts • XGBoost + SHAP • Interactive ROI Simulator",
    summary:
      "End-to-end churn prediction and business-impact simulator combining XGBoost classification, SHAP explainability, cost-sensitive ROI thresholds, and a live FastAPI dashboard.",
    problem:
      "Raw churn probabilities do not tell retention teams why an account is at risk or whether an intervention yields positive net ROI.",
    architecture: [
      "Trained and benchmarked XGBoost classifiers across 7,043 subscription accounts with SHAP per-account risk attribution.",
      "Built a FastAPI REST service delivering live churn scoring, benchmark telemetry, and cost-sensitive ROI simulations.",
      "Connected an interactive Chart.js dashboard with dynamic retention-cost sliders and filterable CSV risk exports."
    ],
    stack: ["Python", "XGBoost", "SHAP", "FastAPI", "Chart.js", "Pandas"],
    githubUrl: "https://github.com/YashasviJadav03/Customer_Churn_Prediction",
    liveUrl: "https://customer-churn-prediction-xstm.onrender.com/",
    docsUrl: null
  }
];

const SKILLS = [
  {
    group: "Languages & Core CS",
    items: [
      "C++17",
      "Python",
      "Java 21",
      "Rust",
      "SQL",
      "JavaScript / TypeScript",
      "DSA",
      "System Design"
    ]
  },
  {
    group: "Backend & Distributed Systems",
    items: [
      "Spring Boot 3",
      "Spring Cloud Gateway",
      "FastAPI",
      "RabbitMQ",
      "WebSockets",
      "Hibernate 6",
      "REST APIs"
    ]
  },
  {
    group: "AI, ML & Data Engineering",
    items: [
      "PyTorch",
      "PEFT (LoRA)",
      "LangGraph",
      "ChromaDB",
      "pgvector",
      "XGBoost & SHAP",
      "Scikit-Learn",
      "Pandas / NumPy / SciPy"
    ]
  },
  {
    group: "Databases, Cloud & Tooling",
    items: [
      "PostgreSQL",
      "Redis",
      "Docker & Compose",
      "Kubernetes",
      "AWS (EC2, RDS)",
      "Prometheus & Grafana",
      "GitHub Actions",
      "React / Vite"
    ]
  }
];
