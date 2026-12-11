const PROFILE = {
  name: "Yashasvi Jadav",
  initials: "YJ",
  headline: "Software Engineer — Distributed Systems, Backend & Applied AI",
  subheadline:
    "B.Tech ICT student at DA-IICT building production-ready backend architectures, real-time data pipelines, and parameter-efficient ML systems.",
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
      detail: "Max Contest Rating",
      accent: "amber"
    },
    {
      platform: "Codeforces",
      rank: "Specialist",
      rating: "1415",
      detail: "Max Contest Rating",
      accent: "cyan"
    }
  ],
  highlights: [
    { value: "23", label: "Public Repositories" },
    { value: "1872", label: "LeetCode Max (Knight)" },
    { value: "1415", label: "Codeforces (Specialist)" },
    { value: "6+", label: "Live Deployed Apps" }
  ]
};

const PROJECTS = [
  {
    id: "opspulse",
    title: "OpsPulse",
    subtitle: "Multi-Tenant Uptime Monitoring & AI On-Call SaaS",
    category: "systems",
    categoryLabel: "Systems & Backend",
    year: "2026",
    featured: true,
    metric: "Java 21 Virtual Threads • pgvector RAG",
    summary:
      "Cloud-native microservices platform with strict tenant data isolation, concurrent HTTP health probing, RabbitMQ event pipelines, and tenant-grounded RAG runbook suggestions.",
    problem:
      "Modern incident response tools often mix tenant telemetry or lack automated runbook grounding during outages, slowing down mean-time-to-resolution.",
    architecture: [
      "Spring Cloud Gateway handles JWT validation, token-bucket rate limiting, and tenant header injection.",
      "Shared-schema multi-tenancy enforced via Hibernate 6 @TenantId and Flyway versioned migrations.",
      "Checker service leverages Java 21 Virtual Threads + Semaphore concurrency control for high-throughput probing.",
      "RabbitMQ topic exchanges with Dead Letter Queues decouple check results from webhook/email alert dispatch.",
      "AI service chunks Markdown runbooks (~500 chars) and performs tenant-filtered cosine similarity search in PostgreSQL pgvector."
    ],
    stack: [
      "Java 21",
      "Spring Boot 3.3",
      "Spring Cloud Gateway",
      "PostgreSQL + pgvector",
      "RabbitMQ",
      "Hibernate 6",
      "GitHub Actions"
    ],
    githubUrl: "https://github.com/YashasviJadav03/OpsPulse",
    liveUrl: null,
    docsUrl: null
  },
  {
    id: "liveboard",
    title: "LiveBoard",
    subtitle: "High-Throughput Real-Time Ranked Leaderboard Engine",
    category: "systems",
    categoryLabel: "Systems & Backend",
    year: "2026",
    featured: true,
    metric: ">430 req/s • 0.00% Error Rate",
    summary:
      "Distributed ranking service leveraging Redis Sorted Sets with 64-bit composite scores for O(log N) deterministic FIFO tie-breaking, WebSocket live pushes, and Prometheus/Grafana observability.",
    problem:
      "High-concurrency leaderboards suffer from tie-breaking ambiguity, database lock contention, and noisy broadcast storms when rank updates arrive at scale.",
    architecture: [
      "Composite score encoding (actual_score * 1e10 + (1e10 - timestamp)) guarantees deterministic FIFO tie-breaking in Redis Sorted Sets.",
      "Sub-millisecond ZREVRANGE and ZREVRANK lookups across All-Time, Daily (2-day TTL), Weekly (8-day TTL), Regional, and Friends windows.",
      "Redis Pub/Sub fanout pushes targeted rank_change, displaced, and top-10 WebSocket events while PostgreSQL 15 maintains an async audit ledger.",
      "Instrumented with Prometheus (/metrics p50/p95/p99 histograms), Grafana dashboards, Docker Compose, Kubernetes manifests, and 86 automated tests."
    ],
    stack: [
      "Python 3.12",
      "FastAPI",
      "Redis",
      "PostgreSQL 15",
      "React",
      "WebSockets",
      "Prometheus & Grafana",
      "Kubernetes"
    ],
    githubUrl: "https://github.com/YashasviJadav03/LiveBoard",
    liveUrl: "https://liveboard-1.onrender.com",
    docsUrl: "https://liveboard-1arv.onrender.com/docs"
  },
  {
    id: "hinglish-intent",
    title: "Hinglish Voice-Agent Intent Classifier",
    subtitle: "PEFT LoRA Transformer for Code-Mixed South Asian NLU",
    category: "ai",
    categoryLabel: "AI / ML & NLP",
    year: "2026",
    featured: true,
    metric: "Zero-Leakage Group Split • LoRA",
    summary:
      "Production-grade NLP microservice classifying Romanized Hindi-English (Hinglish) call transcripts, featuring zero-leakage base_id splitting, noisy OOD benchmarking, and confidence fallback.",
    problem:
      "Monolingual NLU models fail on code-mixed Hinglish voice transcripts due to phonetic spelling variants, ASR noise, and pre-split augmentation data leakage.",
    architecture: [
      "Partitioned 840 base utterances by base_id before applying isolated training augmentation (4,704 train samples), keeping validation and test splits un-augmented.",
      "Automated CI quality gates assert zero base_id overlap across splits and enforce macro-F1 verification bounds.",
      "Benchmarked TF-IDF baselines against fine-tuned DistilBERT + PEFT LoRA across In-Domain and noisy Out-of-Distribution (OOD) ASR corpora.",
      "Served via FastAPI & Docker with configurable confidence thresholding (< 0.60) for safe human/fallback routing."
    ],
    stack: [
      "Python",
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
    id: "quilldb",
    title: "QuillDB",
    subtitle: "Columnar SQL Query Engine in Rust",
    category: "lowlevel",
    categoryLabel: "Low-Level (C++ / Rust)",
    year: "2026",
    featured: true,
    metric: "1,024-Row Batched Volcano Engine",
    summary:
      "Lightweight columnar SQL engine built in Rust implementing a hand-rolled lexer, recursive-descent AST parser, Volcano iterator pipelines, predicate pushdown, and Criterion benchmarks.",
    problem:
      "Row-by-row naive query interpreters incur heavy heap allocations and cache misses when scanning analytical datasets.",
    architecture: [
      "Columnar in-memory storage supporting typed vectors (Int, Float, Text, Bool) with CSV ingestion.",
      "Zero-dependency hand-rolled lexer and recursive-descent parser generating clean Query ASTs supporting GROUP BY, ORDER BY, and compound comparators.",
      "Pull-based Volcano iterator operators (ScanOp, FilterOp, AggregateOp, SortOp, ProjectOp) processing 1,024-row batches.",
      "Predicate pushdown evaluates WHERE filters during scan time before tuple materialization, benchmarked via Criterion on 1K–100K rows."
    ],
    stack: ["Rust (2021)", "Criterion", "Columnar Storage", "SQL Parser", "Volcano Model"],
    githubUrl: "https://github.com/YashasviJadav03/QuillDB",
    liveUrl: null,
    docsUrl: null
  },
  {
    id: "deskmate",
    title: "DeskMate",
    subtitle: "Multi-Agent RAG & Tool-Calling Support System",
    category: "ai",
    categoryLabel: "AI / ML & NLP",
    year: "2026",
    featured: true,
    metric: "LangGraph StateGraph • ChromaDB",
    summary:
      "Enterprise customer support intelligence orchestrator using LangGraph to route informational queries to ChromaDB RAG and operational requests to schema-guided tool execution.",
    problem:
      "Single-prompt chatbots hallucinate order actions or mix policy retrieval with side-effecting API calls without execution observability.",
    architecture: [
      "LangGraph StateGraph Router classifies incoming queries into informational vs. actionable paths.",
      "Retrieval Agent embeds policies with sentence-transformers (all-MiniLM-L6-v2) into ChromaDB for semantic cosine retrieval.",
      "Action Agent invokes typed tools (check_order_status, log_complaint, send_confirmation_email) via a provider-agnostic LLM interface (Gemini / local).",
      "FastAPI + Pydantic v2 gateway logs full execution traces and latency telemetry to SQLite for inspection in the React 19 UI."
    ],
    stack: [
      "LangGraph",
      "FastAPI",
      "ChromaDB",
      "sentence-transformers",
      "React 19",
      "Google Gemini",
      "SQLite"
    ],
    githubUrl: "https://github.com/YashasviJadav03/DeskMate",
    liveUrl: null,
    docsUrl: null
  },
  {
    id: "dse-fault-sim",
    title: "DSE of Fault Simulation Algorithms",
    subtitle: "C++17 Digital VLSI Fault Simulation & Compaction Suite",
    category: "lowlevel",
    categoryLabel: "Low-Level (C++ / Rust)",
    year: "2026",
    featured: true,
    metric: "Up to 18.8× Speedup (64-bit PPFS)",
    summary:
      "High-performance C++17 framework benchmarking Serial, 64-bit Parallel Pattern, and Concurrent fault simulation engines with Verilog parsing, fault collapsing, and vector compaction.",
    problem:
      "Gate-level single stuck-at fault simulation scales poorly across large VLSI netlists without topological ordering, fault collapsing, and bit-level parallelism.",
    architecture: [
      "Structural Verilog netlist parser supporting multi-fanout stems/branches and Kahn's topological sorting for reconvergent fanouts.",
      "Dominance (Checkpoint Theorem) and Equivalence fault collapsing eliminates redundant stuck-at fault sites.",
      "64-bit Parallel Pattern Fault Simulator (PPFS) packs 64 test vectors into uint64_t words for bitwise evaluation, achieving up to 18.8× speedup over Serial.",
      "Concurrent Fault Simulator (CFS) propagates localized fault lists, paired with reverse test vector compaction at 100% preserved coverage."
    ],
    stack: ["C++17", "VLSI CAD", "Bitwise Parallelism", "Kahn's Algorithm", "Makefile"],
    githubUrl: "https://github.com/YashasviJadav03/DSE-of-Fault-Simulation-Algorithms",
    liveUrl: null,
    docsUrl: null
  },
  {
    id: "github-issue-triage",
    title: "GitHub Issue Triage Classifier",
    subtitle: "Multi-Label PEFT LoRA Issue & Priority Classifier",
    category: "ai",
    categoryLabel: "AI / ML & NLP",
    year: "2026",
    featured: false,
    metric: "<2% Trainable Params • Per-Label Calibration",
    summary:
      "End-to-end multi-label transformer system fine-tuning DistilBERT with LoRA and per-label threshold calibration to predict overlapping issue types and priority tiers.",
    problem:
      "Standard softmax multi-class models suppress co-occurring tags (e.g., bug + critical + needs_more_info) and starve rare critical labels under class imbalance.",
    architecture: [
      "Formulated with BCEWithLogitsLoss and independent sigmoid posteriors across all label heads.",
      "Wrapped DistilBERT attention projections (q_lin, k_lin, v_lin, out_lin) with LoRA adapters (r=16, alpha=32), training under 2% of parameters.",
      "Grid-searched validation thresholds (0.10 to 0.90) per label to maximize F1 on low-prevalence critical tags.",
      "Containerized FastAPI inference service deployed live with Swagger API docs and CI pipeline."
    ],
    stack: [
      "Python",
      "PyTorch",
      "DistilBERT",
      "PEFT (LoRA)",
      "FastAPI",
      "Docker"
    ],
    githubUrl: "https://github.com/YashasviJadav03/GitHub-Issue-Triage-Classifier",
    liveUrl: "https://github-issue-triage-api.onrender.com/",
    docsUrl: "https://github-issue-triage-api.onrender.com/docs"
  },
  {
    id: "family360",
    title: "Family360",
    subtitle: "Welfare Intelligence & Entity Resolution Platform",
    category: "fullstack",
    categoryLabel: "Full-Stack & Cloud",
    year: "2026",
    featured: false,
    metric: "<5ms Rule Engine • 33 Districts",
    summary:
      "Unifies fragmented civic registries into 360° household dossiers, detecting duplicate citizen records with fuzzy entity resolution and surfacing unclaimed statutory schemes.",
    problem:
      "Siloed departmental databases cause eligible households to miss welfare entitlements while duplicate records create leakage.",
    architecture: [
      "Sub-5ms deterministic eligibility engine evaluates 11 Gujarat statutory schemes against 40+ rules with zero LLM decision drift.",
      "Multi-pass blocking (district + birth year) paired with Jaro-Winkler and Token Sort fuzzy scoring for explainable entity resolution.",
      "Decoupled AI assistant strictly translates eligibility outputs into citizen-friendly Gujarati and English explanations.",
      "React 19 + Vite district intelligence console backed by FastAPI and PostgreSQL 15."
    ],
    stack: ["FastAPI", "React 19", "PostgreSQL 15", "Fuzzy Matching", "Vite", "OpenAI / Gemini"],
    githubUrl: "https://github.com/YashasviJadav03/Family360",
    liveUrl: "https://family360-1.onrender.com",
    docsUrl: "https://family360-backend.onrender.com/docs"
  },
  {
    id: "grievance-grid",
    title: "Grievance Grid",
    subtitle: "Automated Public Grievance Routing & SLA Engine",
    category: "fullstack",
    categoryLabel: "Full-Stack & Cloud",
    year: "2026",
    featured: false,
    metric: "2-Tier NLP Routing • Auto SLA Escalation",
    summary:
      "Civic complaint portal featuring two-tier rule + TF-IDF/Naive Bayes departmental routing, background SLA breach monitoring, and an append-only audit trail.",
    problem:
      "Public complaints frequently stall in indeterminate queues due to manual misrouting and lack of enforced SLA deadlines.",
    architecture: [
      "Two-tier classifier combines high-confidence pattern matching with TF-IDF + Multinomial Naive Bayes fallback.",
      "Periodic background scanner flags active tickets at 75% elapsed SLA and auto-escalates breached tickets to supervisor CRITICAL queues.",
      "Append-only StatusLog table enforces immutable lifecycle auditability across React 18 officer and analytics dashboards."
    ],
    stack: ["FastAPI", "React 18", "SQLAlchemy", "Scikit-Learn", "Vite"],
    githubUrl: "https://github.com/YashasviJadav03/Grievance_Grid",
    liveUrl: "https://grievance-grid-frontend.onrender.com/",
    docsUrl: null
  },
  {
    id: "trust-scoring",
    title: "Context-Aware Trust Scoring",
    subtitle: "Weak-Supervision Fake Review Detection & Ranking",
    category: "ai",
    categoryLabel: "AI / ML & NLP",
    year: "2026",
    featured: false,
    metric: "Precision@10: 100% • R²: 0.84",
    summary:
      "Detects manipulated e-commerce reviews and stabilizes product rankings using 27 behavioral, linguistic, and temporal signals with weak supervision and Bayesian averaging.",
    problem:
      "Simple average ratings and review counts are easily gamed by coordinated fake review campaigns.",
    architecture: [
      "Engineered 27 behavioral, linguistic, and temporal features across review timelines.",
      "Generated continuous pseudo-labels via weak supervision to train regression trust models.",
      "Aggregated review trust scores into product rankings via Bayesian averaging, achieving Precision@10 of 100% (+25% vs baseline) and Spearman 0.93."
    ],
    stack: ["Python", "Scikit-Learn", "Pandas", "Streamlit", "Bayesian Ranking"],
    githubUrl: "https://github.com/YashasviJadav03/Context_Aware_Trust_Scoring_Recommendation",
    liveUrl: "https://trust-scoring-system.streamlit.app/",
    docsUrl: null
  },
  {
    id: "churn-prediction",
    title: "Customer Churn Prediction",
    subtitle: "Full-Stack XGBoost Retention & ROI Simulator",
    category: "ai",
    categoryLabel: "AI / ML & NLP",
    year: "2026",
    featured: false,
    metric: "XGBoost + SHAP Explainability",
    summary:
      "End-to-end subscription churn prediction platform on 7,043 accounts with FastAPI inference, SHAP feature attribution, interactive ROI cost sliders, and CSV risk export.",
    problem:
      "Subscription businesses need actionable churn probabilities tied to retention campaign ROI rather than opaque black-box scores.",
    architecture: [
      "Trained and benchmarked XGBoost classifiers with SHAP explainability for per-account risk drivers.",
      "FastAPI backend serves live churn scoring, benchmark telemetry, and cost-sensitive ROI simulations.",
      "Interactive Chart.js frontend supports dynamic ROI threshold tuning and filterable risk tables."
    ],
    stack: ["Python", "FastAPI", "XGBoost", "SHAP", "Chart.js", "JavaScript"],
    githubUrl: "https://github.com/YashasviJadav03/Customer_Churn_Prediction",
    liveUrl: "https://customer-churn-prediction-xstm.onrender.com/",
    docsUrl: null
  },
  {
    id: "transitops",
    title: "TransitOps",
    subtitle: "Centralized Fleet Logistics & RBAC Operations Suite",
    category: "fullstack",
    categoryLabel: "Full-Stack & Cloud",
    year: "2026",
    featured: false,
    metric: "RBAC • Automated Compliance Rules",
    summary:
      "Full-stack transport operations platform automating vehicle dispatching, driver license compliance, maintenance scheduling, and expense tracking with conflict prevention.",
    problem:
      "Manual fleet spreadsheets lead to double-booked vehicles, dispatching of in-shop assets, and missed compliance expirations.",
    architecture: [
      "Programmatic scheduling constraints prevent double-booking and dispatch of vehicles under maintenance.",
      "JWT + bcryptjs authentication with role-based access control across Express APIs and React 19 views, plus account lockout protection.",
      "Scheduled node-cron compliance alerts, Nodemailer notifications, Recharts analytics, and client-side PDF/CSV export."
    ],
    stack: ["React 19", "Node.js", "Express", "PostgreSQL", "Docker Compose", "Tailwind CSS"],
    githubUrl: "https://github.com/YashasviJadav03/TransitOps",
    liveUrl: null,
    docsUrl: null
  },
  {
    id: "netflix-cloud-migration",
    title: "Cloud Migration & Resilience Study",
    subtitle: "AWS Lift-and-Shift vs Cloud-Native Benchmark (IT457)",
    category: "fullstack",
    categoryLabel: "Full-Stack & Cloud",
    year: "2026",
    featured: false,
    metric: "AWS EC2 + RDS • Chaos Injection",
    summary:
      "Empirical cloud architecture benchmark comparing local Docker Compose, single-VM AWS EC2 lift-and-shift under Chaos Monkey faults, and decoupled EC2 + AWS RDS.",
    problem:
      "Evaluating concrete resilience, multi-worker latency, and 3-year TCO trade-offs across progressive cloud migration strategies.",
    architecture: [
      "Led Cloud Infrastructure & Lift-and-Shift deployment across progressive AWS architectures.",
      "Evaluated single-point-of-failure behavior under Chaos Monkey fault injection on single-node EC2.",
      "Benchmarked multi-worker latency and 3-year Total Cost of Ownership after refactoring to stateless EC2 + managed AWS RDS PostgreSQL."
    ],
    stack: ["AWS EC2", "AWS RDS", "Docker Compose", "Flask", "PostgreSQL"],
    githubUrl: "https://github.com/YashasviJadav03/IT457_Group35_Netflix_Case_Study",
    liveUrl: null,
    docsUrl: null
  },
  {
    id: "smartgate",
    title: "SmartGate",
    subtitle: "Multi-Threaded Venue Queue Simulation & Balancing",
    category: "lowlevel",
    categoryLabel: "Low-Level (C++ / Rust)",
    year: "2026",
    featured: false,
    metric: "O(1) Gate Routing • C++17",
    summary:
      "Discrete-time multi-threaded C++17 simulation dynamically routing venue attendees across entry turnstiles to minimize ingress duration and waiting latency.",
    problem:
      "Static turnstile selection creates severe queue skew and congested ingress bottlenecks at high-capacity venues.",
    architecture: [
      "Models independent turnstile queues with std::deque for O(1) amortized enqueue/dequeue without vector reallocation.",
      "Tracks spectator lifecycle states in O(1) via fixed-capacity status arrays and thread-safe gate assignment."
    ],
    stack: ["C++17", "Multithreading", "Discrete-Time Simulation", "Data Structures"],
    githubUrl: "https://github.com/YashasviJadav03/SmartGate",
    liveUrl: null,
    docsUrl: null
  }
];

const SKILLS = [
  {
    group: "Languages",
    items: ["C++17", "Python", "Java 21", "Rust", "JavaScript / TypeScript", "SQL"]
  },
  {
    group: "Backend & Distributed Systems",
    items: [
      "FastAPI",
      "Spring Boot 3",
      "Spring Cloud Gateway",
      "Node.js / Express",
      "WebSockets",
      "RabbitMQ",
      "Hibernate 6"
    ]
  },
  {
    group: "AI, ML & Retrieval",
    items: [
      "PyTorch",
      "HuggingFace PEFT (LoRA)",
      "LangGraph",
      "ChromaDB",
      "pgvector",
      "Scikit-Learn",
      "XGBoost & SHAP",
      "Pandas / NumPy / SciPy"
    ]
  },
  {
    group: "Databases & Caching",
    items: ["PostgreSQL", "Redis", "MySQL", "Supabase", "SQLite"]
  },
  {
    group: "Cloud, DevOps & Observability",
    items: [
      "Docker & Compose",
      "Kubernetes",
      "AWS (EC2, RDS)",
      "Prometheus & Grafana",
      "GitHub Actions CI/CD",
      "Render / Vercel",
      "Linux"
    ]
  },
  {
    group: "Frontend & CS Core",
    items: [
      "React 18 / 19",
      "Tailwind CSS",
      "Vite",
      "Data Structures & Algorithms",
      "System Design",
      "DBMS / OS / Networks"
    ]
  }
];
