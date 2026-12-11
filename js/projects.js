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
    { value: "9", label: "Curated Flagship Projects" },
    { value: "1872", label: "LeetCode Max (Knight)" },
    { value: "1415", label: "Codeforces (Specialist)" },
    { value: "5", label: "Live Deployed Apps" }
  ]
};

const PROJECTS = [
  // ---- SDE & SYSTEMS (6) ----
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
    id: "nextchapter",
    title: "NextChapter",
    subtitle: "Full-Stack Digital Library & AI Reading Platform",
    category: "sde",
    categoryLabel: "SDE & Systems",
    year: "2026",
    metric: "React 18 + FastAPI + Supabase • Built-in PDF Reader & AI Moderation",
    summary:
      "Modern web-based digital library offering OAuth authentication, in-browser PDF.js reading, Groq-powered AI content moderation, personalized recommendations, and reading analytics.",
    problem:
      "Online reading platforms often lack unified discovery, safe user-generated review moderation, and personal reading-habit analytics inside a single clean interface.",
    architecture: [
      "React 18 + Vite + Tailwind CSS 4 frontend with built-in PDF.js reader, vocabulary lookup, and dark/light theme persistence.",
      "FastAPI backend integrated with Supabase for scalable storage, OAuth authentication (Google/GitHub), and admin CSV bulk uploads.",
      "Groq-powered AI content moderation validates reviews and comments while personalized recommendation pipelines drive discovery.",
      "Recharts dashboards track reading streaks, pages completed, and annual reading goals across user and admin consoles."
    ],
    stack: [
      "React 18",
      "FastAPI",
      "Supabase",
      "Tailwind CSS",
      "PDF.js",
      "Recharts",
      "Groq AI"
    ],
    githubUrl: "https://github.com/YashasviJadav03/NextChapter",
    liveUrl: "https://www.next-chapter.dev/",
    docsUrl: null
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
    id: "beauty-salon-dbms",
    title: "Beauty Salon DBMS",
    subtitle: "Normalized Multi-Branch Relational Database & Web App",
    category: "sde",
    categoryLabel: "SDE & Systems",
    year: "2025",
    metric: "20+ BCNF-Normalized Tables • 26+ Analytical SQL Queries",
    summary:
      "Full-stack multi-branch salon operations platform combining BCNF-normalized relational schema design, cascading integrity constraints, live SQL analytics, and React + Node.js/Express.",
    problem:
      "Multi-branch service businesses struggle with appointment conflicts, fragmented inventory/billing, and inconsistent staff hierarchy tracking without normalized relational design.",
    architecture: [
      "Translated business rules into a complete ER diagram and 20+ relational tables normalized up to BCNF with composite keys and cascading foreign keys.",
      "Enforced strict CHECK constraints for ratings, stock limits, and membership discounts across branch-scoped transactional tables.",
      "Implemented 26+ complex analytical and managerial SQL queries covering staff performance, inventory flow, and revenue analytics.",
      "Delivered a deployed React + Node.js/Express web application supporting appointments, memberships, billing, and interactive SQL execution."
    ],
    stack: ["React", "Node.js", "Express", "SQL", "DBMS / BCNF", "ER Modeling"],
    githubUrl: "https://github.com/YashasviJadav03/Beauty-Salon-DataBase-Management-System",
    liveUrl: "https://beauty-salon-database-management-system-1.onrender.com",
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
  {
    id: "ldpc-5g-nr",
    title: "LDPC Decoding for 5G NR",
    subtitle: "Hard & Soft Decision Channel Decoding in MATLAB",
    category: "sde",
    categoryLabel: "SDE & Systems",
    year: "2025",
    metric: "2–3 dB Soft-Decision Gain • 10,000 Monte Carlo Trials",
    summary:
      "Implementation and performance validation of 5G New Radio LDPC codes (Base Graphs BG1 & BG2) comparing Bit-Flipping hard-decision and scaled Min-Sum soft-decision decoders.",
    problem:
      "High-throughput 5G communication channels require near-Shannon-limit error correction with practical iterative decoding complexity.",
    architecture: [
      "Built 5G NR LDPC encoder, BPSK modulator, and AWGN channel simulator supporting Base Graphs BG1 and BG2.",
      "Implemented iterative Hard Decision Bit-Flipping (Tanner graph message passing) across multiple code rates (1/4, 1/3, 1/2, 3/5).",
      "Engineered memory-optimized Soft Decision Min-Sum decoder with 0.8 LLR scaling factor, achieving 2–3 dB SNR gain over hard decision.",
      "Validated BER, FER, and convergence (~20 iterations) over 10,000 Monte Carlo trials against the Shannon Limit and Normal Approximation."
    ],
    stack: ["MATLAB", "5G NR LDPC", "AWGN / BPSK", "Monte Carlo Simulation", "Signal Processing"],
    githubUrl: "https://github.com/YashasviJadav03/LDPC-Decoding-for-5G-NR",
    liveUrl: null,
    docsUrl: null
  },

  // ---- AI / ML & DATA (3) ----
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
      "Rust",
      "SQL",
      "JavaScript / TypeScript",
      "MATLAB",
      "DSA",
      "System Design"
    ]
  },
  {
    group: "Backend & Web Systems",
    items: [
      "FastAPI",
      "Node.js / Express",
      "React 18 / 19",
      "WebSockets",
      "Tailwind CSS",
      "Supabase",
      "REST APIs"
    ]
  },
  {
    group: "AI, ML & Data Engineering",
    items: [
      "LangGraph",
      "ChromaDB",
      "Groq / Gemini APIs",
      "XGBoost & SHAP",
      "Scikit-Learn",
      "Pandas / NumPy / SciPy",
      "Bayesian Ranking",
      "Streamlit"
    ]
  },
  {
    group: "Databases, Cloud & Tooling",
    items: [
      "PostgreSQL",
      "Redis",
      "MySQL",
      "Docker & Compose",
      "Kubernetes",
      "Prometheus & Grafana",
      "GitHub Actions",
      "Linux"
    ]
  }
];
