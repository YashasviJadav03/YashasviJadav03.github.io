const PROFILE = {
  name: "Yashasvi Jadav",
  initials: "YJ",
  kicker: "B.Tech ICT · DA-IICT · Final Year (CPI 8.15)",
  tagline: "Building reliable systems, applied AI pipelines — and experiences designed with intention.",
  bio:
    "Final-year ICT engineer at Dhirubhai Ambani University (DA-IICT). Formerly a Machine Learning Intern at CandidRoot Solutions, I combine algorithmic rigor (900+ solved problems, Top 5.52% on LeetCode) with visual craft forged leading graphic design and public relations for IEEE-IAS and I-Fest.",
  location: "Gandhinagar, Gujarat",
  phone: "+91 6352119463",
  email: "yashasviijadav@gmail.com",
  github: "https://github.com/YashasviJadav03",
  linkedin: "https://www.linkedin.com/in/yashasvi-jadav/",
  resumeUrl: "assets/Yashasvi_Jadav_Resume.pdf",
  avatar: "https://avatars.githubusercontent.com/u/177905266?v=4",
  about: {
    headline: "Engineer by training, visual thinker by habit.",
    story: [
      "From Army Public School in Dhrangadhra to final-year B.Tech ICT at DA-IICT (8.15 CPI), I've always been drawn to two things that rarely live in the same room: low-level algorithmic rigor and clean visual communication.",
      "Outside code, leading graphic design for IEEE-IAS and Public Relations for I-Fest taught me how to make complex technical work clear to anyone in seconds—a habit I bring into every API, dashboard, and ML pipeline I ship."
    ],
    lenses: [
      {
        id: "systems",
        label: "Systems & Backend",
        summary:
          "I design fast, predictable backends—from Redis Sorted Set ranking engines sustaining >430 req/s to a batched Rust SQL engine cutting 100K-row query latency by 2.33×.",
        links: [
          { label: "Tomato Live", type: "modal", target: "tomato-live" },
          { label: "Chronos", type: "modal", target: "chronos" },
          { label: "WinterBridge", type: "modal", target: "winterbridge" },
          { label: "LiveBoard", type: "modal", target: "liveboard" },
          { label: "OpsPulse", type: "modal", target: "opspulse" },
          { label: "QuillDB", type: "modal", target: "quilldb" },
          { label: "Fault Simulation DSE", type: "modal", target: "dse-fault-sim" }
        ]
      },
      {
        id: "aiml",
        label: "Applied AI & Data",
        summary:
          "I build ML systems that business teams can actually trust and act on—combining leakage-free validation, SHAP explainability, cost-sensitive thresholds, and LangGraph RAG.",
        links: [
          { label: "CandidRoot ML Intern", type: "scroll", target: "exp-candidroot" },
          { label: "AegisAI", type: "modal", target: "aegisai" },
          { label: "TokenLens", type: "modal", target: "tokenlens" },
          { label: "DeskMate", type: "modal", target: "deskmate" },
          { label: "Hinglish Classifier", type: "modal", target: "hinglish-intent" },
          { label: "Trust Scoring", type: "modal", target: "trust-scoring" },
          { label: "Churn Prediction", type: "modal", target: "churn-prediction" }
        ]
      },
      {
        id: "ownership",
        label: "Design & Ownership",
        summary:
          "Whether coordinating I-Fest outreach or shipping full-stack apps with React and FastAPI, I care about clarity, documentation, and end-to-end execution.",
        links: [
          { label: "NextChapter", type: "modal", target: "nextchapter" },
          { label: "IEEE-IAS Design Lead", type: "scroll", target: "lead-ieee" },
          { label: "Business Club", type: "scroll", target: "lead-biz" }
        ]
      }
    ]
  },
  bento: [
    {
      label: "Experience",
      value: "ML Intern",
      meta: "CandidRoot Solutions · May–Jul 2026",
      scrollTo: "exp-candidroot"
    },
    {
      label: "LeetCode",
      value: "1872 Knight",
      meta: "Top 5.52% Globally · 900+ Solved",
      scrollTo: "ach-leetcode"
    },
    {
      label: "Academics",
      value: "8.15 CPI",
      meta: "B.Tech ICT · DA-IICT (2023–Present)",
      scrollTo: "edu-daiict"
    },
    {
      label: "Codeforces",
      value: "1415 Specialist",
      meta: "Competitive Programming",
      scrollTo: "ach-codeforces"
    }
  ],
  experience: [
    {
      id: "exp-candidroot",
      role: "Machine Learning Intern",
      company: "CandidRoot Solutions Pvt. Ltd.",
      location: "Ahmedabad, Gujarat",
      period: "May 2026 – July 2026",
      relatedProjectId: "churn-prediction",
      relatedProjectLabel: "Customer Churn Prediction",
      highlights: [
        {
          label: "End-to-End Churn Pipeline",
          text: "Developed a production churn prediction pipeline on `7,043` records comparing Logistic Regression, Random Forest, and XGBoost with `5-fold CV` and `GridSearchCV`, reaching `0.844` test AUC; applied `SMOTE` to lift churner recall from `52.7%` to `78.1%`."
        },
        {
          label: "Actionable Business Delivery",
          text: "Shipped a FastAPI service and interactive dashboard (live predictions, risk queues, ROI simulation, CSV export) using a cost-sensitive decision threshold and `SHAP` explanations so business teams could act directly on risk insights."
        }
      ]
    }
  ],
  leadership: [
    {
      id: "lead-ieee",
      role: "Execomm Member",
      org: "IEEE-IAS Student Branch",
      period: "Feb. 2024 – Dec. 2025",
      details:
        "Led graphic design and visual branding across branch initiatives, coordinated events with cross-functional teams, and served as Core Member, Public Relations for I-Fest — Gujarat's largest technical fest."
    },
    {
      id: "lead-biz",
      role: "Core Member",
      org: "Business Club",
      period: "Mar. 2025 – Jan. 2026",
      details:
        "Organized speaker sessions, startup pitch competitions, and financial literacy drives while managing event design, outreach, and sponsor relations."
    }
  ],
  achievements: [
    {
      id: "ach-leetcode",
      badge: "Top 5.52% Globally",
      title: "LeetCode Knight (1872)",
      text: "Max contest rating of `1872` on LeetCode, ranking in the top `5.52%` globally across rated contests."
    },
    {
      id: "ach-codeforces",
      badge: "900+ Problems Solved",
      title: "Codeforces Specialist (1415)",
      text: "Max rating of `1415` on Codeforces, with `900+` algorithmic problems solved across LeetCode, Codeforces, and GeeksforGeeks."
    },
    {
      id: "ach-dlai",
      badge: "100% Score",
      title: "DeepLearning.AI — Andrew Ng",
      text: "Completed both Supervised Machine Learning and Advanced Learning Algorithms with a `100%` score."
    }
  ],
  education: [
    {
      id: "edu-daiict",
      school: "Dhirubhai Ambani University (DA-IICT)",
      degree: "B.Tech, Information & Communication Technology",
      location: "Gandhinagar, Gujarat",
      period: "2023 – Present (Final Year)",
      score: "CPI: 8.15",
      notes:
        "Relevant Coursework: Data Structures & Algorithms, Operating Systems, Computer Networks, Cloud Computing, Machine Learning, Exploratory Data Analysis, DBMS, Distributed Systems, System Design, Probability & Statistics.",
      projectLinks: [
        { label: "OpsPulse (System Design)", id: "opspulse" },
        { label: "QuillDB (DBMS)", id: "quilldb" },
        { label: "Fault Sim DSE (DSA)", id: "dse-fault-sim" },
        { label: "Trust Scoring (ML)", id: "trust-scoring" }
      ]
    },
    {
      id: "edu-12th",
      school: "Navkar Public School (GSEB)",
      degree: "Higher Secondary (Class 12th)",
      location: "Ahmedabad, Gujarat",
      period: "2022 – 2023",
      score: "80.92%",
      notes: ""
    },
    {
      id: "edu-10th",
      school: "Army Public School (CBSE)",
      degree: "Secondary (Class 10th)",
      location: "Dhrangadhra, Gujarat",
      period: "2020 – 2021",
      score: "94.4%",
      notes: ""
    }
  ]
};

const PROJECTS = [
  // ---- SDE & SYSTEMS (7) ----
  {
    id: "tomato-live",
    title: "Tomato Live",
    subtitle: "Geospatial Food Delivery Dispatch & Live Tracking Backend",
    category: "sde",
    categoryLabel: "SDE & Systems",
    year: "2026",
    metric: "19.78 GPS/s · 300 Orders / 120s · 0 5xx on AWS Lightsail",
    kpis: [
      { value: "19.78/s", label: "GPS Updates Accepted" },
      { value: "4.86 s", label: "READY → Offer p99" },
      { value: "5.65 s", label: "READY → Assign p99" },
      { value: "0 / 0 / 0", label: "5xx / 429 / Violations" }
    ],
    summary:
      "Production-deployed dispatch and live rider-tracking backend using PostgreSQL 16 + PostGIS, SKIP LOCKED fenced leases, Redis pub/sub wakeups, and authenticated SSE replay.",
    problem:
      "Real-time delivery dispatch must prevent double-assigning riders under concurrent offers, handle bursty GPS telemetry, and recover missed tracking events on client reconnect.",
    architecture: [
      {
        label: "Transactional Outbox & Leases",
        text: "READY state, order history, tracking events, and queue rows commit in one ACID transaction; workers claim jobs via `SKIP LOCKED` and fenced leases while partial unique indexes enforce one active assignment per order."
      },
      {
        label: "Geospatial & Real-Time Stack",
        text: "Built with Python 3.12, `FastAPI`, async `SQLAlchemy 2`, `asyncpg`, `Alembic`, `PostgreSQL 16 + PostGIS`, `GeoAlchemy2`, and `Redis` behind `Caddy` HTTPS."
      },
      {
        label: "SSE Replay & Frontend",
        text: "Authenticated Server-Sent Events (`SSE`) replay missed tracking events or rebuild state snapshots into a `React + TypeScript + TanStack Query + MapLibre GL JS` UI."
      },
      {
        label: "AWS Host Benchmark",
        text: "Evaluator run on AWS Lightsail (`100` riders, `300` orders in `120s`) completed `246` deliveries during arrival + `54` in drain at `19.78 GPS/s` with `0` HTTP 5xx, `0` unexpected 429s, and `0` violations."
      }
    ],
    stack: [
      "Python 3.12",
      "FastAPI",
      "PostgreSQL 16 + PostGIS",
      "Redis",
      "SQLAlchemy 2 (async)",
      "React + TypeScript",
      "MapLibre GL JS",
      "Caddy / AWS Lightsail"
    ],
    githubUrl: "https://github.com/YashasviJadav03/tomato-live",
    liveUrl: "https://tomato-live-prod.duckdns.org/",
    docsUrl: "https://tomato-live-prod.duckdns.org/docs"
  },
  {
    id: "winterbridge",
    title: "WinterBridge",
    subtitle: "Event-Driven Serverless Relief Dispatch on AWS",
    category: "sde",
    categoryLabel: "SDE & Systems",
    year: "2026",
    metric: "DynamoDB TransactWrite · 20-Way Race Verified · 0 5xx",
    kpis: [
      { value: "AWS SAM", label: "Lambda + DynamoDB" },
      { value: "331.27 ms", label: "20-Way Race p95" },
      { value: "0", label: "Conservation Failures" },
      { value: "33 Tests", label: "Backend + Frontend" }
    ],
    summary:
      "Serverless relief-drive coordination platform on AWS Lambda and DynamoDB using atomic TransactWriteItems, DynamoDB Streams replanning, Cognito RBAC, and SQS dead-letter queues.",
    problem:
      "Multi-centre supply dispatch risks double-allocating scarce inventory under concurrent volunteer claims and breaking conservation invariants when shelter demand shifts mid-route.",
    architecture: [
      {
        label: "Atomic DynamoDB Claims",
        text: "Single `TransactWriteItems` claims with persistent `IDEMP#` keys, `CancellationReasons` classification, and bounded jittered retries guarantee no item is promised twice."
      },
      {
        label: "Event-Driven Replanning",
        text: "Filtered DynamoDB Streams (`INSERT` on `EVENT#`) trigger a Python 3.13 Planner Lambda for idempotent `PLAN#CURRENT` rebuilds with partial-batch failure reporting to `SQS DLQ`."
      },
      {
        label: "Serverless AWS & Security",
        text: "Deployed via `AWS SAM` (`ap-southeast-2`) with `Amazon Cognito` RBAC (`coordinator`, `volunteer`, `viewer`), `API Gateway` JWT authorizer, `CloudWatch` alarms, and `AWS Amplify` React SPA."
      },
      {
        label: "Verified Invariants",
        text: "Passes `31` backend + `2` frontend tests, live `20-way` race (`331.27 ms` p95), and `soak.py` (`0` 5xx, `conservationChecksFailed: 0`)."
      }
    ],
    stack: [
      "AWS Lambda (Python 3.13)",
      "DynamoDB + Streams",
      "API Gateway",
      "Amazon Cognito",
      "AWS SQS & CloudWatch",
      "AWS SAM",
      "React + Leaflet"
    ],
    githubUrl: "https://github.com/YashasviJadav03/WinterBridge",
    liveUrl: "https://winterbridge.amplify.app/",
    docsUrl: null
  },
  {
    id: "chronos",
    title: "Chronos",
    subtitle: "Distributed Durable Execution & Saga Workflow Engine",
    category: "sde",
    categoryLabel: "SDE & Systems",
    year: "2026",
    metric: "Fenced Leases · SKIP LOCKED · Reverse-Topological Sagas",
    kpis: [
      { value: "Java 21", label: "Spring Boot 3.4 + gRPC" },
      { value: "ACID + Outbox", label: "PostgreSQL 16 Authority" },
      { value: "Fenced", label: "Monotonic Lease Tokens" },
      { value: "Saga", label: "Reverse-Topological Undo" }
    ],
    summary:
      "Durable DAG workflow engine backed by PostgreSQL 16 as the sole authoritative store, featuring SKIP LOCKED scheduling, monotonic fencing tokens, Kafka outbox relay, and live SSE DAG inspection.",
    problem:
      "Distributed workflows suffer duplicate side effects after worker crashes, split-brain state across queues, and broken compensation when multi-step runs fail midway.",
    architecture: [
      {
        label: "Single Authoritative Store",
        text: "PostgreSQL 16 owns `workflow_definition`, `workflow_run`, `step_run`, `task_attempt`, `workflow_event`, and `outbox` in ACID transactions via Spring JDBC and Flyway (`V1–V5`)."
      },
      {
        label: "Fenced Worker Leases",
        text: "Schedules ready tasks via `FOR UPDATE SKIP LOCKED` with monotonic `fencing_token` increments; stale heartbeats/completions are rejected with `409 Conflict` (REST) or `FAILED_PRECONDITION` (gRPC)."
      },
      {
        label: "Idempotent Sagas & Outbox",
        text: "Enforces deterministic effect keys (`run_id:node_id:forward` / `compensate`), reconciles in-flight `LEASED` steps, and compensates failures in reverse topological order (`O(V+E)` Kahn's DAG)."
      },
      {
        label: "gRPC SDK & Visual Inspector",
        text: "Includes a Java `HttpClient` + Protobuf/gRPC worker SDK, Kafka outbox relay, Redis token-bucket rate limiter, Chaos Lab, and React 19 UI (`@xyflow/react`, Monaco Editor, SSE `/stream`)."
      }
    ],
    stack: [
      "Java 21",
      "Spring Boot 3.4",
      "PostgreSQL 16",
      "gRPC & Protobuf",
      "Kafka",
      "Redis",
      "SSE",
      "React 19",
      "@xyflow/react"
    ],
    githubUrl: "https://github.com/YashasviJadav03/Chronos",
    liveUrl: "https://chronofrontend.vercel.app",
    docsUrl: "https://chronos-api-o9z5.onrender.com/actuator/health"
  },
  {
    id: "opspulse",
    title: "OpsPulse",
    subtitle: "Multi-Tenant Uptime Monitoring & AI On-Call SaaS",
    category: "sde",
    categoryLabel: "SDE & Systems",
    year: "2026",
    metric: "Java 21 Virtual Threads · Spring Boot 3.3 · pgvector RAG",
    kpis: [
      { value: "Java 21", label: "Virtual Threads (Loom)" },
      { value: "4 Services", label: "Gateway, Core, Checker, AI" },
      { value: "RabbitMQ", label: "Topic Exchange + DLQ" },
      { value: "pgvector", label: "Tenant-Isolated RAG" }
    ],
    summary:
      "Cloud-native microservices platform in Java 21 and Spring Boot 3 delivering strict tenant isolation, concurrent HTTP health probing, RabbitMQ event pipelines, and tenant-grounded RAG runbook suggestions.",
    problem:
      "Multi-tenant incident platforms risk cross-tenant telemetry leakage and leave on-call engineers searching fragmented runbooks manually during outages.",
    architecture: [
      {
        label: "API Gateway & Security",
        text: "Spring Cloud Gateway (`:8080`) handles `JJWT` HMAC-SHA256 validation, token-bucket rate limiting, and `X-Tenant-Id` / `X-User-Role` header injection."
      },
      {
        label: "Multi-Tenancy & Persistence",
        text: "Core service (`:8081`) enforces shared-schema tenant isolation using Hibernate 6 `@TenantId`, `CurrentTenantIdentifierResolver`, PostgreSQL 16, and Flyway migrations."
      },
      {
        label: "Concurrent Probing",
        text: "Checker service (`:8082`) executes concurrent HTTP probes with Java 21 Virtual Threads (`Project Loom`), `HttpClient`, and `Semaphore` concurrency control."
      },
      {
        label: "Event-Driven Alerting",
        text: "RabbitMQ 3.13 (`opspulse.events` topic exchange + `opspulse.events.dlq` Dead Letter Queue) decouples check results from Strategy-pattern webhook/email alerts."
      },
      {
        label: "Tenant-Grounded RAG & Observability",
        text: "AI service (`:8083`) chunks Markdown runbooks (`~500` chars, `50` overlap) into `pgvector` for cosine search; instrumented with Actuator, Prometheus metrics, and MDC logging."
      }
    ],
    stack: [
      "Java 21",
      "Spring Boot 3.3",
      "Spring Cloud Gateway",
      "PostgreSQL 16 + pgvector",
      "RabbitMQ 3.13",
      "Hibernate 6",
      "JUnit 5 & Mockito",
      "GitHub Actions"
    ],
    githubUrl: "https://github.com/YashasviJadav03/OpsPulse",
    liveUrl: null,
    docsUrl: null
  },
  {
    id: "liveboard",
    title: "LiveBoard",
    subtitle: "Real-Time Ranked Leaderboard Engine",
    category: "sde",
    categoryLabel: "SDE & Systems",
    year: "2026",
    metric: ">430 req/s · 0% Errors · 500 Concurrent Users",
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
        label: "Rate Limiting & Load Testing",
        text: "Atomic Redis sliding-window pipeline (`INCR` + `EXPIRE`) enforces per-user quotas (`10 req/min`); load-tested via `Locust` under `500` concurrent users."
      },
      {
        label: "Observability & CI/CD",
        text: "Prometheus 2.51 scrapes `/metrics` every `2s` (`p50/p95/p99` histograms) into Grafana 10.4; GitHub Actions runs Flake8, Pytest (`86` tests), Vite builds, Docker Compose, and Kubernetes manifests."
      }
    ],
    stack: [
      "Python 3.12",
      "FastAPI",
      "Redis 7",
      "PostgreSQL 15",
      "React 19",
      "WebSockets",
      "Locust",
      "Prometheus & Grafana",
      "Docker & Kubernetes"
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
    metric: "React 18 + FastAPI + Supabase · PDF.js · Groq AI",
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
    metric: "2.33× Filter Speedup (117.06 → 50.25 ms) · 1.86× Group-By",
    kpis: [
      { value: "2.33×", label: "Filter Query Speedup" },
      { value: "50.25 ms", label: "100K-Row Latency" },
      { value: "1.86×", label: "Group-By Speedup" },
      { value: "1,024", label: "Rows / Iterator Batch" }
    ],
    summary:
      "Columnar SQL engine built from scratch in Rust with a hand-rolled lexer, recursive-descent AST parser, 1,024-row batched Volcano iterator pipeline, and predicate pushdown.",
    problem:
      "Row-by-row naive SQL interpreters suffer excessive heap allocations, repeated cloning, and poor CPU cache locality on analytical queries.",
    architecture: [
      {
        label: "Columnar Storage",
        text: "Stores typed in-memory column vectors (`Int(i64)`, `Float(f64)`, `Text(String)`, `Bool(bool)`) ingested via `csv` (`v1.3`)."
      },
      {
        label: "Lexer & AST Parser",
        text: "Zero-dependency character scanner and recursive-descent parser generating `Query` ASTs supporting `SELECT`, `WHERE`, `GROUP BY`, `ORDER BY`, and compound comparators."
      },
      {
        label: "Batched Volcano Pipeline",
        text: "Pull-based `Operator` trait (`ScanOp`, `FilterOp`, `AggregateOp`, `SortOp`, `ProjectOp`) processes data in `1,024-row` batches, validated against a naive row-by-row baseline."
      },
      {
        label: "Predicate Pushdown & Criterion",
        text: "Evaluates `WHERE` filters during scan to skip intermediate row materialization — reducing `100,000-row` filter latency from `117.06 ms` to `50.25 ms` (`2.33×`) and achieving `1.86×` on `GROUP BY`."
      }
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
    metric: "Up to 18.8× Speedup · 92–99% Vector Compaction",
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
        text: "Backward elimination discards `92.6%–99.0%` of redundant test vectors (`2048 → 20` on 8-Bit Carry Select Adder) while preserving `100%` fault coverage."
      }
    ],
    stack: ["C++17 (-O3)", "GNU Make", "Verilog Parser", "Kahn's Algorithm", "Bitwise Parallelism", "VLSI CAD"],
    githubUrl: "https://github.com/YashasviJadav03/DSE-of-Fault-Simulation-Algorithms",
    liveUrl: null,
    docsUrl: null
  },

  // ---- AI / ML & DATA (7) ----
  {
    id: "aegisai",
    title: "AegisAI",
    subtitle: "Adaptive LLM Training, Learned Routing & Inference Platform",
    category: "aiml",
    categoryLabel: "AI / ML & Data",
    year: "2026",
    metric: "100% Schema Validity · 0.6311 EM (+3.15×) · 1.525 ms p95",
    kpis: [
      { value: "100%", label: "Schema Validity" },
      { value: "0.6311 EM", label: "Learned Router (vs 0.20)" },
      { value: "1.525 ms", label: "p95 Inference Latency" },
      { value: "1,920", label: "Seeded Invoice Records" }
    ],
    summary:
      "End-to-end LLM fine-tuning, learned model routing, and inference benchmarking platform for structured business invoice extraction with forgetting audits and cost-latency Pareto evaluation.",
    problem:
      "Routing every extraction request to a large teacher LLM is cost-prohibitive, while small base models drop accuracy on complex edge-case invoices.",
    architecture: [
      {
        label: "Group-Aware Dataset",
        text: "Generates `1,920` seeded invoice records (`1,800` synthetic + `120` challenge) with group-aware `train/val/test` splits (`make data`) to prevent leakage."
      },
      {
        label: "QLoRA & Promotion Gate",
        text: "Runs teacher audit on `train` split only, QLoRA SFT fine-tuning, catastrophic forgetting audits, and automated registry promotion gates (`make eval`)."
      },
      {
        label: "Calibrated Learned Router",
        text: "Trains heuristic, logistic, and `XGBoost` routers (`train_router.py`); on `225` frozen test records, `learned_router` reaches `0.6311` Record EM (`1.0000` schema validity) at `$0.000006` mean cost."
      },
      {
        label: "Concurrency & Pareto Reports",
        text: "Benchmarks inference concurrency (`1, 4, 8, 16`), exports JSON/CSV/Markdown reports and `final_pareto.svg`, and ships with a React UI, Docker Compose, `pytest`, and `ruff`."
      }
    ],
    stack: [
      "Python",
      "PyTorch",
      "QLoRA",
      "XGBoost",
      "vLLM",
      "FastAPI",
      "React",
      "Docker Compose",
      "Ruff & Pytest"
    ],
    githubUrl: "https://github.com/YashasviJadav03/AegisAI",
    liveUrl: "https://aegis-ai-nine-mu.vercel.app",
    docsUrl: null
  },
  {
    id: "tokenlens",
    title: "TokenLens",
    subtitle: "LLM Cost Audit & Deterministic Optimization Platform",
    category: "aiml",
    categoryLabel: "AI / ML & Data",
    year: "2026",
    metric: "22 Models · 6 Providers · Micro-Dollar Engine · 52 Tests",
    kpis: [
      { value: "22 Models", label: "6 Verified Providers" },
      { value: "10⁻⁶ USD", label: "Integer Micro-Dollar Math" },
      { value: "$5/day", label: "Atomic Redis Lua Guard" },
      { value: "52 Tests", label: "Vitest + fast-check" }
    ],
    summary:
      "Full-stack LLM cost audit and optimization app calculating deterministic model downgrade, routing, prompt caching, and batch savings across 22 models with plain-English AI intake.",
    problem:
      "AI teams overpay on frontier LLMs because floating-point token estimators drift, AI parsers hallucinate pricing math, and public LLM endpoints risk runaway key spend.",
    architecture: [
      {
        label: "Zero-Hallucination Engine",
        text: "Separates `Gemini` plain-English intake (`Zod` schema extraction) from `src/features/optimizer/`, which has zero UI/DB/network imports and computes integer micro-dollars (`1 USD = 1,000,000`)."
      },
      {
        label: "Fail-Closed Budget Guard",
        text: "Upstash Redis executes an atomic Lua sliding-window rate limit and `$5/day` UTC budget cap, falling back cleanly to manual mode if exhausted."
      },
      {
        label: "Persistence & Lead Flow",
        text: "Server-only `Supabase` Postgres client stores shareable `/report/[id]` audits (`PublicReportDto` separated from `leads`) with `Resend` email delivery."
      },
      {
        label: "Rigorous Verification",
        text: "Verified with ESLint, strict TypeScript (`typecheck`), `52` Vitest unit/integration and `fast-check` property tests, plus `Playwright` E2E journeys."
      }
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Zod",
      "Upstash Redis (Lua)",
      "Supabase",
      "Gemini API",
      "Vitest & fast-check",
      "Playwright"
    ],
    githubUrl: "https://github.com/YashasviJadav03/Credex_TokenLens",
    liveUrl: "https://credex-token-lens.vercel.app/",
    docsUrl: null
  },
  {
    id: "hinglish-intent",
    title: "Hinglish Intent Classifier",
    subtitle: "PEFT LoRA Transformer for Code-Mixed Voice-Agent NLU",
    category: "aiml",
    categoryLabel: "AI / ML & Data",
    year: "2026",
    metric: "Zero-Leakage Split · PEFT LoRA · OOD ASR Benchmark",
    kpis: [
      { value: "PEFT LoRA", label: "Fine-Tuned DistilBERT" },
      { value: "4,704", label: "Augmented Train Samples" },
      { value: "120 OOD", label: "Noisy ASR Benchmark" },
      { value: "< 0.60", label: "Confidence Fallback Gate" }
    ],
    summary:
      "Production NLP microservice classifying Romanized Hindi-English (Hinglish) voice transcripts with zero-leakage group splitting, noisy OOD benchmarking, and confidence fallback.",
    problem:
      "Monolingual NLU models fail on code-mixed Hinglish voice transcripts due to phonetic spelling variants, ASR noise, and pre-split augmentation leakage.",
    architecture: [
      {
        label: "Zero-Leakage Group Split",
        text: "Partitioned `840` base utterances by `base_id` (`70/15/15`) before isolated training augmentation (`4,704` train samples), keeping validation (`126`) and test (`126`) un-augmented."
      },
      {
        label: "CI Quality Gates",
        text: "Automated GitHub Actions checks assert `Train_base_id ∩ Test_base_id = ∅` and enforce realistic macro-F1 bounds (`0.75 ≤ F1 ≤ 0.99`)."
      },
      {
        label: "Multi-Backbone Benchmark",
        text: "Evaluated classical ML (`TF-IDF` + SVM/LR/NB) against `DistilBERT + PEFT LoRA` across clean In-Domain and `120` noisy Out-of-Distribution (`OOD`) ASR samples, plus Indic tokenizer fertility analysis (`MuRIL`, `Hing-BERT`)."
      },
      {
        label: "Production Fallback API",
        text: "Dockerized FastAPI microservice with Swagger `/docs`, Hugging Face Hub weights, and configurable confidence thresholding (`< 0.60`) to safely route ambiguous speech."
      }
    ],
    stack: [
      "Python 3.10+",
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
    id: "github-issue-triage",
    title: "GitHub Issue Triage Classifier",
    subtitle: "Multi-Label PEFT LoRA Issue & Priority Classifier",
    category: "aiml",
    categoryLabel: "AI / ML & Data",
    year: "2026",
    metric: "<2% Trainable Params (LoRA) · Per-Label Threshold Calibration",
    kpis: [
      { value: "< 2%", label: "Trainable LoRA Params" },
      { value: "r=16, α=32", label: "Attention LoRA Rank" },
      { value: "0.10–0.90", label: "Per-Label Threshold Grid" },
      { value: "FastAPI", label: "Live Docker Service" }
    ],
    summary:
      "End-to-end multi-label transformer system fine-tuning DistilBERT with PEFT LoRA and independent per-label threshold calibration to predict overlapping issue types and priority tiers.",
    problem:
      "Standard softmax multi-class models suppress co-occurring tags (e.g., `bug + critical + needs_more_info`) and starve rare critical labels under class imbalance.",
    architecture: [
      {
        label: "Multi-Label Formulation",
        text: "Uses `BCEWithLogitsLoss` and independent sigmoid posteriors `σ(z_k)` across all output heads so multiple issue types and priorities fire concurrently."
      },
      {
        label: "Parameter-Efficient LoRA",
        text: "Wraps `distilbert-base-uncased` attention projections (`q_lin`, `k_lin`, `v_lin`, `out_lin`) with LoRA matrices (`r=16`, `α=32`), training under `2%` of parameters."
      },
      {
        label: "Per-Label Calibration",
        text: "Replaces static `0.5` cutoffs by grid-searching validation thresholds (`0.10 ≤ t ≤ 0.90`, step `0.05`) per label to maximize F1 on rare tags like `critical` and `duplicate`."
      },
      {
        label: "Containerized Inference",
        text: "Served via Dockerized FastAPI with CI pipeline, live web UI, and interactive Swagger `/docs`."
      }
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
    githubUrl: "https://github.com/YashasviJadav03/GitHub-Issue-Triage-Classifier",
    liveUrl: "https://github-issue-triage-api.onrender.com/",
    docsUrl: "https://github-issue-triage-api.onrender.com/docs"
  },
  {
    id: "deskmate",
    title: "DeskMate",
    subtitle: "Multi-Agent RAG & Tool-Calling Resolution System",
    category: "aiml",
    categoryLabel: "AI / ML & Data",
    year: "2026",
    metric: "100% Routing & Tool Accuracy · 60 ChromaDB Chunks",
    kpis: [
      { value: "100%", label: "Routing & Tool Accuracy" },
      { value: "15 Queries", label: "Evaluation Suite" },
      { value: "60 Chunks", label: "ChromaDB Knowledge Base" },
      { value: "384-dim", label: "MiniLM Embeddings" }
    ],
    summary:
      "Multi-agent query resolution system using LangGraph to route informational queries to ChromaDB RAG and operational requests to schema-guided tool execution with full trace telemetry.",
    problem:
      "Monolithic LLM prompts blur policy retrieval with side-effecting tool calls and provide no execution observability when diagnosing errors.",
    architecture: [
      {
        label: "StateGraph Orchestration",
        text: "LangGraph `StateGraph` Router Agent classifies queries into `informational` (policy Q&A) vs. `actionable` (operational tasks)."
      },
      {
        label: "Grounded RAG Pipeline",
        text: "Retrieval Agent embeds `60` support chunks locally with `sentence-transformers` (`all-MiniLM-L6-v2`, `384-dim`) into `ChromaDB` (`PersistentClient`) for cosine similarity search."
      },
      {
        label: "Schema-Guided Tools",
        text: "Action Agent invokes typed handlers (`order_lookup`, `log_complaint`, `send_confirmation_email`) via a provider-agnostic LLM interface (Google Gemini or local fallback)."
      },
      {
        label: "Telemetry & Evaluation",
        text: "SQLite logs routes, tool payloads, and latency for the React 19 trace inspector UI; validated on a `15-query` evaluation suite with `100%` routing and tool-call accuracy."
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
    metric: "Precision@10: 100% (+25%) · Spearman: 0.9306 · R²: 0.8429",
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
    metric: "Test AUC: 0.844 · SMOTE Recall: 78.1% · $25.8K ROI",
    kpis: [
      { value: "0.844", label: "Test AUC (5-Fold CV)" },
      { value: "78.1%", label: "Recall w/ SMOTE" },
      { value: "$25,820", label: "Est. Net ROI Benefit" },
      { value: "7,043", label: "Customer Records" }
    ],
    summary:
      "Production internship ML project comparing Logistic Regression, Random Forest, and XGBoost with SMOTE rebalancing, SHAP explainability, and cost-sensitive ROI simulation.",
    problem:
      "Raw churn probabilities do not explain why an account is at risk or whether retention outreach generates positive net ROI.",
    architecture: [
      {
        label: "Model Benchmarking",
        text: "Compared Logistic Regression, Random Forest, and tuned XGBoost with `5-fold` stratified CV and `GridSearchCV` across `7,043` accounts (`0.844` test AUC, `0.808` accuracy)."
      },
      {
        label: "Imbalance & Explainability",
        text: "`SMOTE` lifted churner recall from `52.7% → 78.1%` (`~48%` more at-risk accounts identified), paired with global `SHAP` summary and per-account waterfall plots."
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
    stack: ["Python", "XGBoost", "SHAP", "SMOTE", "GridSearchCV", "FastAPI", "Chart.js", "Pandas"],
    githubUrl: "https://github.com/YashasviJadav03/Customer_Churn_Prediction",
    liveUrl: "https://customer-churn-prediction-xstm.onrender.com/",
    docsUrl: null
  }
];

const SKILLS = [
  {
    group: "Languages",
    items: [
      "C / C++ (C++17)",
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
    group: "Backend & Distributed Systems",
    items: [
      "FastAPI",
      "Spring Boot 3",
      "Spring Cloud Gateway",
      "Node.js & Express",
      "Flask",
      "REST APIs",
      "gRPC & Protobuf",
      "SSE (Streaming)",
      "Pydantic v2",
      "WebSockets",
      "Socket.io",
      "Redis Pub/Sub",
      "Kafka",
      "RabbitMQ",
      "Rate Limiting",
      "Async & Multithreading",
      "Hibernate 6 & SQLAlchemy",
      "JWT & OAuth"
    ]
  },
  {
    group: "AI, ML & GenAI",
    items: [
      "PyTorch",
      "Hugging Face Transformers",
      "PEFT (LoRA / QLoRA)",
      "vLLM",
      "DistilBERT",
      "LangGraph (Multi-Agent)",
      "RAG & Tool Calling",
      "Sentence Embeddings",
      "Vector Search (ChromaDB, pgvector)",
      "XGBoost & GridSearchCV",
      "SHAP & SMOTE",
      "Scikit-Learn",
      "TF-IDF & VADER",
      "Bayesian Ranking",
      "Recommender Systems",
      "Groq / Gemini / OpenAI APIs",
      "Pandas, NumPy, SciPy",
      "Matplotlib, Seaborn, OpenCV"
    ]
  },
  {
    group: "Frontend & Visual Design",
    items: [
      "React 18 / 19",
      "Next.js",
      "Vite",
      "TanStack Query",
      "Tailwind CSS",
      "Framer Motion",
      "React Router",
      "Recharts & Chart.js",
      "@xyflow/react & Monaco Editor",
      "MapLibre GL JS & Leaflet",
      "PDF.js",
      "Streamlit",
      "HTML5 / CSS3",
      "Figma & Branding"
    ]
  },
  {
    group: "Databases, Cloud & DevOps",
    items: [
      "PostgreSQL & PostGIS",
      "Redis (Sorted Sets, Upstash Lua)",
      "DynamoDB (Streams & Transactions)",
      "MySQL & SQLite",
      "Supabase",
      "Flyway & Alembic",
      "Query Parsing & Optimization",
      "Docker & Compose",
      "Kubernetes",
      "AWS (Lambda, API Gateway, Cognito, SQS, EC2, RDS, Lightsail, SAM)",
      "Prometheus, Grafana & CloudWatch",
      "Caddy",
      "Locust (Load Testing)",
      "GitHub Actions CI/CD",
      "Vercel, Render & Amplify",
      "Linux"
    ]
  },
  {
    group: "Testing, Tools & Core CS",
    items: [
      "Pytest, Ruff, mypy & Flake8",
      "Vitest, fast-check & Playwright",
      "Testcontainers",
      "Criterion (Rust)",
      "JUnit 5 & Mockito",
      "uv, Git, GitHub & GNU Make",
      "Zod, PyJWT & argon2-cffi",
      "Postman & Jupyter",
      "BCrypt, DOMPurify & Resend",
      "Razorpay",
      "Data Structures & Algorithms",
      "System Design",
      "DBMS & BCNF",
      "Operating Systems",
      "Computer Networks",
      "Probability & Statistics",
      "OOP & Software Engineering"
    ]
  }
];
