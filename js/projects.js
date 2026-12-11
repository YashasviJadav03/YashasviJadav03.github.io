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
    kpis: [
      { value: ">430 req/s", label: "Sustained Throughput" },
      { value: "0.00%", label: "Error Rate (500 CCU)" },
      { value: "O(log N)", label: "Rank Lookup Complexity" },
      { value: "86", label: "Passing Pytest Tests" }
    ],
    summary:
      "Distributed ranking engine using Redis Sorted Sets and 64-bit composite scores for deterministic FIFO tie-breaking, targeted WebSocket pushes, and Prometheus/Grafana observability.",
    problem:
      "High-concurrency leaderboards face tie-breaking inconsistencies, relational lock contention, and broadcast storms under frequent score updates.",
    architecture: [
      {
        label: "Deterministic Tie-Breaking",
        text: "Encodes scores as `actual_score * 1e10 + (1e10 - timestamp)` in Redis 7 Sorted Sets so equal scores resolve in FIFO order without secondary sorts."
      },
      {
        label: "Multi-Segment Ranking",
        text: "Runs atomic `ZADD` writes across All-Time, Daily (`2-day TTL`), Weekly (`8-day TTL`), Regional, and Friends windows with sub-ms `ZREVRANGE` and `ZREVRANK` reads."
      },
      {
        label: "Targeted Push & Audit Trail",
        text: "Redis Pub/Sub fans out `rank_change`, `displaced`, and top-10 `leaderboard_update` WebSocket events while PostgreSQL 15 records an async audit ledger."
      },
      {
        label: "Rate Limiting",
        text: "Atomic Redis sliding-window pipeline (`INCR` + `EXPIRE`) enforces per-user quotas (default `10 req/min`), returning `429` on bursts."
      },
      {
        label: "Observability & CI/CD",
        text: "Prometheus 2.51 scrapes `/metrics` every `2s` (`p50/p95/p99` histograms) into Grafana 10.4; GitHub Actions runs Flake8, Pytest, Vite builds, Docker Compose, and Kubernetes manifests."
      }
    ],
    stack: [
      "Python 3.12",
      "FastAPI",
      "Redis 7",
      "PostgreSQL 15",
      "React 19",
      "WebSockets",
      "Prometheus & Grafana",
      "Docker & Kubernetes",
      "GitHub Actions"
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
    metric: "React 18 + FastAPI + Supabase • PDF.js • Groq AI",
    kpis: [
      { value: "React 18", label: "Frontend + Vite" },
      { value: "FastAPI", label: "Python AI Service" },
      { value: "Supabase", label: "DB, Auth & Storage" },
      { value: "Groq AI", label: "Content Moderation" }
    ],
    summary:
      "Modern digital library platform with OAuth authentication, in-browser PDF.js reader, Groq-powered AI content moderation, personalized recommendations, and reading analytics.",
    problem:
      "Online reading platforms often lack unified book discovery, automated review moderation, and personal reading-habit analytics inside a single responsive interface.",
    architecture: [
      {
        label: "Reading Experience",
        text: "Built with React 18, Vite, Tailwind CSS 4, Framer Motion, and `PDF.js` for in-browser reading, vocabulary lookup, custom reading lists, and persistent dark/light themes."
      },
      {
        label: "Backend & Storage",
        text: "Supabase powers PostgreSQL tables (`books`, `reading_progress`, `reading_lists`, `subscriptions`), OAuth (`Google`, `GitHub`), and storage buckets (`covers`, `pdfs`)."
      },
      {
        label: "AI Moderation & Security",
        text: "FastAPI + Pydantic microservice calls Groq API to moderate reviews and comments, paired with `DOMPurify` XSS protection, `FingerprintJS`, and Razorpay payments."
      },
      {
        label: "Analytics & Admin Ops",
        text: "Recharts dashboards track reading streaks, pages read, and annual goals, while admin consoles support CSV bulk uploads of books, covers, and PDFs."
      }
    ],
    stack: [
      "React 18",
      "Vite",
      "Tailwind CSS 4",
      "FastAPI",
      "Supabase",
      "Groq API",
      "PDF.js",
      "Recharts",
      "Socket.io",
      "Razorpay"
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
    kpis: [
      { value: "Rust 2021", label: "Systems Language" },
      { value: "1,024", label: "Rows / Iterator Batch" },
      { value: "1K–100K", label: "Benchmarked Rows" },
      { value: "5 Ops", label: "Volcano Pipeline" }
    ],
    summary:
      "In-memory columnar SQL engine built in Rust featuring a hand-rolled lexer, recursive-descent AST parser, Volcano iterator pipeline, predicate pushdown, and Criterion benchmarks.",
    problem:
      "Row-by-row naive SQL interpreters suffer excessive heap allocations, repeated cloning, and poor CPU cache locality on analytical queries.",
    architecture: [
      {
        label: "Columnar Storage",
        text: "Stores typed in-memory column vectors (`Int(i64)`, `Float(f64)`, `Text(String)`, `Bool(bool)`) ingested via `csv` (`v1.3`)."
      },
      {
        label: "Lexer & AST Parser",
        text: "Zero-dependency character scanner and recursive-descent parser generating `Query` ASTs supporting `WHERE`, `GROUP BY`, `ORDER BY`, and compound comparators (`!=`, `<=`, `>=`)."
      },
      {
        label: "Batched Volcano Pipeline",
        text: "Pull-based `Operator` trait (`ScanOp`, `FilterOp`, `AggregateOp`, `SortOp`, `ProjectOp`) processes data in `1,024-row` batches via `next_batch()`."
      },
      {
        label: "Pushdown & Benchmarking",
        text: "Evaluates `WHERE` predicates during table scans before materializing tuples; compared against a naive row-by-row baseline using `criterion` (`v0.5`) across an interactive REPL (`\\load`, `\\engine`)."
      }
    ],
    stack: ["Rust (2021)", "Columnar Storage", "Volcano Model", "SQL Parser", "csv", "Criterion"],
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
    kpis: [
      { value: "20+", label: "Normalized Tables" },
      { value: "BCNF", label: "Normalization Level" },
      { value: "26+", label: "Analytical SQL Queries" },
      { value: "3 Portals", label: "Customer, Staff, Admin" }
    ],
    summary:
      "Multi-branch salon management platform built from ER modeling and BCNF normalization proofs through PostgreSQL/SQLite schema design and a full-stack React + Express app.",
    problem:
      "Multi-branch service businesses struggle with appointment conflicts, fragmented inventory/billing, and inconsistent staff hierarchy tracking without strict relational design.",
    architecture: [
      {
        label: "ER & Relational Design",
        text: "Modeled core entities (`Customer`, `Staff`, `Service`, `Product`, `Branch`, `Supplier`) with M:N relations (`Books_Appointment`, `Purchase`, `Provides`) and supervisory hierarchy (`Supervisor_ID`)."
      },
      {
        label: "BCNF & Integrity",
        text: "Normalized `20+` tables through `1NF → 2NF → 3NF → BCNF` with composite keys, cascading `ON DELETE` / `ON UPDATE` foreign keys, and `CHECK` constraints."
      },
      {
        label: "SQL Analytics Engine",
        text: "Authored `26+` managerial SQL queries covering branch revenue, top-rated staff, low-stock alerts, loyalty tracking, and seasonal demand."
      },
      {
        label: "Full-Stack Portals",
        text: "React + Vite frontend backed by Node.js, Express, `JWT`, and `BCrypt` delivers Customer, Staff, and Admin dashboards plus a live SQL query sandbox."
      }
    ],
    stack: ["React", "Vite", "Node.js", "Express.js", "PostgreSQL / SQLite", "JWT", "BCrypt", "BCNF"],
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
    metric: "Up to 18.8× Speedup • 92–99% Vector Compaction",
    kpis: [
      { value: "18.8×", label: "Max PPFS Speedup" },
      { value: "28–35%", label: "Fault List Reduction" },
      { value: "92–99%", label: "Test Vector Compaction" },
      { value: "5 Circuits", label: "ISCAS / ALU Benchmarks" }
    ],
    summary:
      "High-performance C++17 framework benchmarking Serial, 64-bit Parallel Pattern, and Concurrent fault simulation engines with Verilog parsing, fault collapsing, and compaction.",
    problem:
      "Gate-level single stuck-at fault simulation scales poorly across large VLSI circuits without topological ordering, fault collapsing, and bit-level parallelism.",
    architecture: [
      {
        label: "Netlist Parser & Sort",
        text: "Parses structural Verilog netlists with multi-fanout branches and applies Kahn's topological sort for reconvergent fanout ordering."
      },
      {
        label: "Fault Collapsing",
        text: "Dominance (Checkpoint Theorem) and Equivalence collapsing cut active stuck-at fault lists by `28%–35%` prior to simulation."
      },
      {
        label: "3 Simulation Engines",
        text: "Compares Serial (`SFS`), 64-bit Parallel Pattern (`PPFS` packing `uint64_t` vectors — `17.52×` on 6-Bit ALU, `14.09×` on 8-Bit Barrel Shifter, up to `18.8×`), and Concurrent (`CFS`)."
      },
      {
        label: "Reverse Compaction",
        text: "Backward elimination discards `92.6%–99.0%` of redundant test vectors (e.g., `2048 → 20` on 8-Bit Carry Select Adder) while preserving `100%` fault coverage."
      }
    ],
    stack: ["C++17 (-O3)", "GNU Make", "Verilog Parser", "Kahn's Algorithm", "Bitwise Parallelism", "VLSI CAD"],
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
    kpis: [
      { value: "2–3 dB", label: "Soft vs Hard SNR Gain" },
      { value: "10,000", label: "Monte Carlo Trials" },
      { value: "~20 Iters", label: "Typical Convergence" },
      { value: "BG1 & BG2", label: "5G NR Base Graphs" }
    ],
    summary:
      "MATLAB implementation and validation of 5G New Radio LDPC codes (BG1 & BG2) comparing Bit-Flipping hard-decision and scaled Min-Sum soft-decision decoders.",
    problem:
      "High-throughput 5G wireless channels require near-Shannon-limit error correction while keeping iterative message-passing decoding practical.",
    architecture: [
      {
        label: "Channel Pipeline",
        text: "Built 5G NR LDPC encoder (`BG1: NR_1_5_352`, `BG2: NR_2_6_52`), `BPSK` modulator (`±1`), and `AWGN` noise channel simulator."
      },
      {
        label: "Hard Decision Decoder",
        text: "Iterative Tanner-graph Bit-Flipping decoder supporting code rates `1/4`, `1/3`, `1/2`, and `3/5`."
      },
      {
        label: "Soft Decision Decoder",
        text: "Memory-optimized Min-Sum message-passing decoder using Log-Likelihood Ratios (`LLR`) with scaling factor `0.8`, yielding `2–3 dB` SNR gain over hard decision."
      },
      {
        label: "Theoretical Validation",
        text: "Evaluated `BER`, `FER`, and decoding success (`Pc`) over `N = 10,000` Monte Carlo trials against the Shannon Limit and Normal Approximation."
      }
    ],
    stack: ["MATLAB", "5G NR LDPC", "AWGN / BPSK", "Min-Sum / LLR", "Monte Carlo Simulation"],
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
    metric: "LangGraph StateGraph • ChromaDB RAG • Trace Observability",
    kpis: [
      { value: "3 Agents", label: "Router, RAG, Action" },
      { value: "384-dim", label: "MiniLM Embeddings" },
      { value: "ChromaDB", label: "Persistent Vector Store" },
      { value: "SQLite", label: "Trace & Latency Logs" }
    ],
    summary:
      "Multi-agent query resolution system using LangGraph to route informational queries to ChromaDB RAG and operational requests to schema-guided tool execution with full trace logging.",
    problem:
      "Monolithic LLM prompts blur policy retrieval with side-effecting tool calls and provide no execution observability when diagnosing errors.",
    architecture: [
      {
        label: "StateGraph Orchestration",
        text: "LangGraph `StateGraph` Router Agent classifies queries into `informational` (policy Q&A) vs. `actionable` (operational tasks)."
      },
      {
        label: "Grounded RAG Pipeline",
        text: "Retrieval Agent embeds support docs locally with `sentence-transformers` (`all-MiniLM-L6-v2`, `384-dim`) into `ChromaDB` (`PersistentClient`) for cosine similarity search."
      },
      {
        label: "Schema-Guided Tools",
        text: "Action Agent invokes typed handlers (`check_order_status`, `log_complaint`, `send_confirmation_email`) via a provider-agnostic LLM interface (Google Gemini or local rule-based fallback)."
      },
      {
        label: "Observability & Eval",
        text: "FastAPI + Pydantic v2 gateway logs traces, latency, and token metrics to SQLite for the React 19 `AgentTracePanel`, paired with `run_eval.py` accuracy checks."
      }
    ],
    stack: [
      "LangGraph",
      "ChromaDB",
      "sentence-transformers",
      "FastAPI",
      "Pydantic v2",
      "Google Gemini",
      "React 19",
      "SQLite",
      "Docker"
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
    kpis: [
      { value: "100%", label: "Precision@10 (+25%)" },
      { value: "0.9306", label: "Test Spearman Corr." },
      { value: "0.8429", label: "Test R² Score" },
      { value: "883K", label: "Amazon Reviews" }
    ],
    summary:
      "Weak-supervision ML ranking pipeline analyzing 27 behavioral, linguistic, and temporal signals plus 5,000 TF-IDF features to detect fake reviews and compute Bayesian product rankings.",
    problem:
      "Naive average ratings and review counts are easily gamed by coordinated fake review bursts, distorting product rankings.",
    architecture: [
      {
        label: "Dataset & Leakage Control",
        text: "Processed `883,636` Amazon Fashion reviews (`168,281` products, `339,231` users) with `70/15/15` split; fitted `TF-IDF` (`5,000` dims) strictly on training data."
      },
      {
        label: "Feature Engineering",
        text: "Engineered `27` structured behavioral, temporal, and text features (including `VADER` sentiment, repetition ratio, and rating deviation) for `5,027` total dimensions."
      },
      {
        label: "Weak Supervision & Models",
        text: "Generated continuous trust pseudo-labels with penalty terms; XGBoost Regressor (`RMSE: 0.0501`, `R²: 0.8429`) outperformed Gradient Boosting, Random Forest, and Linear baselines."
      },
      {
        label: "Bayesian Product Ranking",
        text: "Aggregated review scores via `(n * trust_weighted_rating + m * C) / (n + m)` (`m=5`, `C=3.78`), achieving `Precision@10: 100%` and external validation across 4 tests."
      }
    ],
    stack: [
      "Python",
      "XGBoost",
      "Scikit-Learn",
      "TF-IDF & VADER",
      "Pandas",
      "Bayesian Ranking",
      "SQLite / PostgreSQL",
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
    metric: "Test AUC: 0.845 • SMOTE Recall: 78.1% • $25.8K Net Benefit",
    kpis: [
      { value: "0.845", label: "XGBoost Test AUC" },
      { value: "78.1%", label: "Recall w/ SMOTE" },
      { value: "$25,820", label: "Est. Net ROI Benefit" },
      { value: "7,043", label: "Customer Records" }
    ],
    summary:
      "Full-stack churn prediction and ROI simulation app comparing Logistic Regression, Random Forest, and XGBoost with SMOTE rebalancing, SHAP explainability, and threshold tuning.",
    problem:
      "Raw churn probabilities do not explain why an account is at risk or whether retention outreach generates positive net ROI.",
    architecture: [
      {
        label: "Model Benchmarking",
        text: "Compared Logistic Regression (`AUC: 0.840`), Random Forest (`0.843`), and tuned XGBoost (`Test AUC: 0.845`, `Accuracy: 0.808`, `F1: 0.593`) using `5-fold` stratified CV."
      },
      {
        label: "Imbalance & Explainability",
        text: "`SMOTE` lifted churner recall from `52.7% → 78.1%` (`~48%` more at-risk accounts caught), paired with global `SHAP` summary and per-account waterfall plots."
      },
      {
        label: "Cost-Sensitive Threshold",
        text: "Optimized decision threshold `t* = 0.29` under outreach costs (`$50` cost, `$600` retained value, `30%` success), yielding `$25,820` estimated net benefit (`78.3%` recall)."
      },
      {
        label: "Full-Stack Serving",
        text: "FastAPI REST API (`/api/predict`, `/api/risk-scores`, `/api/simulate-roi`, `/api/export-csv`) connected to an interactive `Chart.js` frontend with ROI sliders."
      }
    ],
    stack: ["Python", "XGBoost", "SHAP", "SMOTE", "Scikit-Learn", "FastAPI", "Chart.js", "Pandas"],
    githubUrl: "https://github.com/YashasviJadav03/Customer_Churn_Prediction",
    liveUrl: "https://customer-churn-prediction-xstm.onrender.com/",
    docsUrl: null
  }
];

const SKILLS = [
  {
    group: "Languages",
    items: [
      "C++ (C++17)",
      "Python",
      "Java (Java 21)",
      "Rust",
      "SQL",
      "JavaScript",
      "TypeScript",
      "MATLAB"
    ]
  },
  {
    group: "Backend & APIs",
    items: [
      "FastAPI",
      "Spring Boot 3",
      "Spring Cloud Gateway",
      "Node.js & Express",
      "Flask",
      "REST APIs",
      "Pydantic v2",
      "WebSockets",
      "Socket.io",
      "RabbitMQ",
      "Hibernate 6",
      "SQLAlchemy",
      "JWT & OAuth"
    ]
  },
  {
    group: "AI, ML & Data Science",
    items: [
      "PyTorch",
      "HuggingFace PEFT (LoRA)",
      "DistilBERT",
      "LangGraph",
      "ChromaDB",
      "sentence-transformers",
      "pgvector",
      "XGBoost",
      "SHAP & SMOTE",
      "Scikit-Learn",
      "TF-IDF & VADER",
      "Bayesian Ranking",
      "Groq / Gemini / OpenAI APIs",
      "Pandas",
      "NumPy",
      "SciPy",
      "Matplotlib & Seaborn",
      "OpenCV"
    ]
  },
  {
    group: "Frontend & Visualization",
    items: [
      "React 18 / 19",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "React Router",
      "Recharts",
      "Chart.js",
      "PDF.js",
      "Streamlit",
      "HTML5 / CSS3",
      "Figma"
    ]
  },
  {
    group: "Databases, Cloud & DevOps",
    items: [
      "PostgreSQL",
      "Redis (Sorted Sets, Pub/Sub)",
      "MySQL",
      "SQLite",
      "Supabase",
      "Flyway",
      "Docker & Compose",
      "Kubernetes",
      "AWS (EC2, RDS)",
      "Prometheus & Grafana",
      "GitHub Actions CI/CD",
      "Vercel & Render",
      "Linux"
    ]
  },
  {
    group: "Testing, Tools & Core CS",
    items: [
      "Pytest & Flake8",
      "Criterion (Rust)",
      "JUnit 5 & Mockito",
      "GNU Make & Git",
      "Postman & Jupyter",
      "BCrypt & DOMPurify",
      "Razorpay",
      "Data Structures & Algorithms",
      "System Design",
      "DBMS & BCNF",
      "Operating Systems",
      "Computer Networks",
      "OOP & Software Engineering"
    ]
  }
];
