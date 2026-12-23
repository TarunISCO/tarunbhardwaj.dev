// Single source of truth for site copy. The chatbot knowledge base is built from this file too.

export const site = {
  name: "Tarun Bhardwaj",
  handle: "tarun.bhardwaj",
  url: process.env.SITE_URL ?? "https://tarunbhardwaj.dev",
  title: "Tarun Bhardwaj · GenAI Solution Architect",
  description:
    "GenAI Solution Architect building multi-agent systems, agentic Text-to-SQL and RAG platforms that run real business processes, with evals, permissions and audit trails built in.",
  role: "Senior Data Scientist & GenAI Solution Architect",
  company: "Fractal",
  location: "Gurugram, India · remote worldwide",
  education: "B.Tech, Information Technology · IIIT Vadodara",
  status: "Open to Applied AI / FDE roles & select engagements",
  email: "tarunisco@gmail.com",
  // Set to the Cal.com link once the account is created. Falls back to email.
  bookingUrl: "https://cal.com/tarun.bhardwaj/architecture-review" as string | null,
  social: {
    linkedin: "https://www.linkedin.com/in/tarunisco",
    github: "https://github.com/TarunISCO",
    x: "https://x.com/tarunisco",
  },
  clientDescriptor: "a global healthcare technology leader",
};

export const bookingHref =
  site.bookingUrl ??
  `mailto:${site.email}?subject=${encodeURIComponent("Architecture call")}`;

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/writing", label: "Writing" },
  { href: "/flagship", label: "Flagship" },
  { href: "/about", label: "About" },
];

export const headlineMetrics = [
  { value: "480K+", label: "systems analysed" },
  { value: "410K+", label: "qualified opportunities" },
  { value: "€10.2B", label: "addressable revenue surfaced" },
  { value: "5+", label: "enterprise GenAI platforms architected" },
];

export const inProduction = [
  "LangGraph",
  "OpenAI Agents SDK",
  "MCP",
  "Azure OpenAI",
  "Databricks",
  "FastAPI",
];

export const about = {
  short:
    "I'm a GenAI Solution Architect with 7+ years across machine learning, data engineering and generative AI. I design and ship multi-agent systems that do real operational work for enterprise teams, not demos that stall after the pilot.",
  long: [
    "I'm a Senior Data Scientist and GenAI Solution Architect at Fractal, where I architect and deliver enterprise GenAI platforms for a global healthcare technology leader. I work as architect, tech lead, builder and advisor in parallel, leading a team of 12–15 across concurrent workstreams.",
    "My work spans the full stack of applied AI: multi-agent orchestration, agentic Text-to-SQL, RAG architectures, enterprise data platforms and recommendation systems. Platforms I've built have analysed 480K+ installed systems and surfaced €10.2B in addressable revenue.",
    "I also co-lead an innovation pillar that builds reusable GenAI capabilities: 4 delivered so far, with 8–9 more in progress. Before Fractal, I spent close to three years at Cognam Technologies building computer vision and fraud detection systems, and led a small ML team there.",
    "I care about the unglamorous parts that decide whether AI ships: data contracts, evaluation, permissions, auditability and cost. Trust is the product.",
  ],
  askMeAbout: [
    "Agentic AI architectures",
    "Enterprise GenAI platform design",
    "Text-to-SQL at enterprise scale",
    "RAG pipeline design",
    "Multi-agent orchestration (MCP, LangGraph)",
    "LLM evaluation strategies",
    "Building high-value POCs fast",
  ],
  roles: ["Applied AI Architect", "Forward Deployed Engineer", "Staff GenAI Engineer"],
};

export type Experience = {
  title: string;
  company: string;
  period: string;
  current?: boolean;
  summary: string;
  points: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    title: "Senior Data Scientist · GenAI Solution Architect",
    company: "Fractal",
    period: "Apr 2025 — Present",
    current: true,
    summary:
      "Leading GenAI delivery across multiple concurrent projects for a global healthcare technology leader, as architect, tech lead, builder, advisor and innovation co-lead.",
    points: [
      "Architected 5+ enterprise GenAI platforms: agentic analytics, strategic account intelligence, channel partner planning, ITSM and asset catalog solutions.",
      "Lead and mentor 12–15 data scientists across concurrent GenAI workstreams within one strategic account.",
      "Go-to builder for high-value POCs that combine domain knowledge with technical depth.",
      "Write proposals for new use cases and guide project teams on agentic AI and NL2SQL implementation.",
      "Co-lead the account Innovation Pillar: 4 reusable GenAI capabilities delivered, 8–9 in progress.",
    ],
    tags: ["Multi-Agent Systems", "RAG", "LangGraph", "FastAPI", "React", "Azure OpenAI", "Text-to-SQL"],
  },
  {
    title: "Data Scientist",
    company: "Fractal",
    period: "Dec 2021 — Mar 2025",
    summary:
      "Delivered enterprise-scale data engineering and analytics for a global healthcare technology leader. Grew from individual contributor to leading the CLUE programme end-to-end with a team of 10.",
    points: [
      "Built CLUE, a recommendation platform unifying fragmented data into upgrade, renewal and replacement opportunities across 480K+ systems.",
      "Surfaced 410K+ qualified opportunities worth €10.2B in total addressable revenue.",
      "Integrated ~30 enterprise datasets into an Account 360 intelligence concept for Greater China.",
      "Built equipment analytics (AU/NZ) and business value measurement frameworks (Greater China).",
    ],
    tags: ["PySpark", "Delta Lake", "Azure", "Databricks", "CRM Analytics", "Power BI"],
  },
  {
    title: "Machine Learning Team Lead",
    company: "Cognam Technologies",
    period: "Aug 2021 — Dec 2021",
    summary:
      "Led a team of 5 engineers delivering ML solutions, including identity resolution for transactional data and an R&D initiative on UI mockup-to-code automation.",
    points: [
      "Delivered an identity resolution system for transactional data.",
      "Guided R&D combining image captioning with reinforcement learning for mockup-to-code conversion.",
    ],
    tags: ["Team Leadership", "Identity Resolution", "Reinforcement Learning", "NLP"],
  },
  {
    title: "Machine Learning Engineer",
    company: "Cognam Technologies",
    period: "May 2019 — Jul 2021",
    summary:
      "Built and deployed face recognition with spoof detection, and an ensemble fraud detection model with automated retraining.",
    points: [
      "99%+ spoof detection accuracy against photo and video replay attacks.",
      "98%+ precision on fraud detection with drift-triggered retraining.",
      "Reduced authentication time by 40%.",
    ],
    tags: ["Computer Vision", "Fraud Detection", "XGBoost", "Flask"],
  },
  {
    title: "Software Engineer Trainee",
    company: "Cognam Technologies",
    period: "Jan 2019 — May 2019",
    summary:
      "Analysed 1M+ financial transactions for fraud patterns and built baseline classifiers.",
    points: ["Baseline fraud models reaching 92% accuracy."],
    tags: ["Python", "Scikit-learn", "SQL"],
  },
];

export type DiagramNode = {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  detail: string;
  kind?: "user" | "agent" | "data" | "gate" | "service";
};

export type Diagram = {
  query: string;
  nodes: DiagramNode[];
  edges: [string, string][];
  run: string[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  kicker: string;
  oneLiner: string;
  role: string;
  team: string;
  duration: string;
  outcome: string;
  metrics: { value: string; label: string }[];
  context: string;
  problem: string;
  approach: { title: string; body: string }[];
  results: string[];
  lessons: string[];
  stack: string[];
  diagram: Diagram;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "agentic-text-to-sql",
    title: "Agentic Text-to-SQL Engine",
    kicker: "Multi-agent · recommendation intelligence",
    oneLiner:
      "Business users ask questions in plain English, get validated answers from enterprise data, and publish qualified opportunities straight into CRM.",
    role: "Technical Lead",
    team: "4 engineers",
    duration: "4 months",
    outcome: "Natural language to validated CRM opportunity, in one workflow",
    metrics: [
      { value: "NL → CRM", label: "question to published opportunity" },
      { value: "1-click", label: "publish to CRM" },
      { value: "4 mo", label: "concept to delivery" },
    ],
    context:
      "Commercial and sales teams at a global healthcare technology leader needed to find, validate and act on install-base growth opportunities across large equipment fleets.",
    problem:
      "Manual analysis was slow, and non-technical users had no direct way into the complex enterprise datasets where opportunities actually lived. Insights that did surface rarely made it into the CRM workflows where sales teams act.",
    approach: [
      {
        title: "A multi-agent system, not a chatbot",
        body: "I designed a platform where conversational AI, retrieval, validation and CRM publishing are separate, cooperating agents orchestrated with LangGraph. Each agent has one job and a clear contract.",
      },
      {
        title: "Text-to-SQL that respects the data model",
        body: "A Text-to-SQL agent translates business questions into executable queries over enterprise datasets, grounded with retrieval over schema and business definitions so it answers the question the user actually meant.",
      },
      {
        title: "Recommendation intelligence",
        body: "A recommendation agent identifies upgrade, replacement and lifecycle opportunities from install-base data, so the system proposes actions instead of just returning tables.",
      },
      {
        title: "Validation before anything ships",
        body: "A validation layer checks recommendation eligibility, upgrade paths and business-rule compliance before a user can act. Nothing reaches the CRM unverified.",
      },
      {
        title: "Close the loop",
        body: "One-click publishing pushes validated opportunities into CRM with automatic stakeholder notifications. A feedback framework captures every interaction to keep improving recommendation quality.",
      },
    ],
    results: [
      "Non-technical users query enterprise install-base data in natural language.",
      "Validated opportunities move from question to CRM in a single workflow.",
      "Session management with conversation history, caching, saved queries and feedback tracking.",
      "A feedback loop that continuously improves recommendation quality.",
    ],
    lessons: [
      "Separate agents with narrow responsibilities are easier to evaluate, debug and trust than one large prompt.",
      "Validation is a feature users see. Showing why a recommendation is eligible drives adoption.",
      "The last mile (CRM write-back) is where business value is realised; design it first, not last.",
    ],
    stack: [
      "Python", "FastAPI", "React", "LangGraph", "Azure OpenAI", "RAG", "Vector Search",
      "PostgreSQL", "Azure Data Lake", "CRM Integration", "Docker",
    ],
    diagram: {
      query: "which install-base accounts qualify for an upgrade this quarter?",
      nodes: [
        { id: "user", label: "Sales user", sub: "react chat", x: 9, y: 50, kind: "user", detail: "Business users ask questions in plain English through a React chat interface with history, saved queries and feedback." },
        { id: "orch", label: "Orchestrator", sub: "langgraph", x: 29, y: 50, kind: "service", detail: "A LangGraph orchestrator behind a FastAPI gateway routes each request to the right agents and manages session state and caching." },
        { id: "sql", label: "Text-to-SQL", sub: "agent", x: 50, y: 18, kind: "agent", detail: "Translates the question into executable SQL over enterprise datasets, grounded with schema and business definitions via retrieval." },
        { id: "rag", label: "Retrieval", sub: "vector search", x: 50, y: 50, kind: "data", detail: "Vector search over schema docs, business rules and reference material gives agents the context they need." },
        { id: "reco", label: "Recommender", sub: "agent", x: 50, y: 82, kind: "agent", detail: "Identifies upgrade, replacement and lifecycle opportunities from install-base data." },
        { id: "valid", label: "Validator", sub: "business rules", x: 71, y: 50, kind: "gate", detail: "Checks eligibility, upgrade paths and business-rule compliance before anything can be published." },
        { id: "crm", label: "CRM publish", sub: "1-click", x: 91, y: 50, kind: "service", detail: "Validated opportunities are published into CRM with automated stakeholder notifications. Interactions feed back into quality improvement." },
      ],
      edges: [["user", "orch"], ["orch", "sql"], ["orch", "rag"], ["orch", "reco"], ["sql", "valid"], ["rag", "valid"], ["reco", "valid"], ["valid", "crm"]],
      run: ["user", "orch", "rag", "sql", "reco", "valid", "crm"],
    },
  },
  {
    slug: "clue",
    title: "CLUE: Customer Loyalty Upgrade Engine",
    kicker: "Lakehouse · recommendation engine · CRM",
    oneLiner:
      "A lakehouse-plus-rules engine that turned fragmented customer and product data into 410K+ qualified sales opportunities, delivered inside Salesforce.",
    role: "Lead Data Engineer & Solution Designer",
    team: "10 engineers (led end-to-end)",
    duration: "24 months",
    outcome: "€10.2B in addressable revenue surfaced",
    metrics: [
      { value: "480K+", label: "systems analysed" },
      { value: "410K+", label: "qualified opportunities" },
      { value: "€10.2B", label: "addressable revenue" },
    ],
    context:
      "A global healthcare technology leader had extensive customer and product data spread across disconnected systems, while sales focused mostly on new acquisitions.",
    problem:
      "There was no scalable way to turn install-base, contract, licensing and service data into actionable sales opportunities. Significant expansion revenue from upgrades, renewals and replacements went undiscovered.",
    approach: [
      {
        title: "One view of the customer",
        body: "Designed a 360° customer intelligence platform unifying install-base, contracts, software licensing, service cases and NPS data.",
      },
      {
        title: "Medallion architecture for governance",
        body: "Implemented Bronze → Silver → Gold layers on Azure Data Lake with Delta Lake and Unity Catalog, so every recommendation is traceable to its sources.",
      },
      {
        title: "Resolve conflicting truth",
        body: "Built a feature aggregation framework with order-of-precedence logic to resolve conflicting attributes coming from multiple source systems.",
      },
      {
        title: "Configurable recommendation engine",
        body: "A parameterised engine evaluates customer eligibility against configurable business rules for upgrades, replacements, training and renewals. Business owners change rules without code changes.",
      },
      {
        title: "Meet sales where they work",
        body: "Pushed recommendations into Salesforce via REST APIs and embedded CRM Analytics dashboards for lead discovery, funnel monitoring and win/loss analysis.",
      },
    ],
    results: [
      "480K+ systems analysed across international markets.",
      "410K+ qualified upgrade, replacement and training opportunities identified.",
      "€10.2B total addressable revenue surfaced.",
      "Automated opportunity generation replaced manual lead qualification.",
      "Deployed across multiple international markets.",
    ],
    lessons: [
      "Data quality is product quality. Recommendation accuracy depends directly on consistent master data.",
      "Governance enables scale. Documentation, ownership and rule traceability become critical as adoption grows.",
      "Adoption beats technical perfection. Embedding in Salesforce drove far higher usage than a standalone tool would have.",
      "Feedback loops improve the system. Win/loss outcomes continuously sharpened recommendation quality.",
    ],
    stack: [
      "Azure Data Lake", "Azure Data Factory", "Delta Lake", "Unity Catalog", "PySpark",
      "Python", "Salesforce CRM Analytics", "Salesforce REST APIs",
    ],
    diagram: {
      query: "find every account eligible for an upgrade, renewal or training offer",
      nodes: [
        { id: "src", label: "Source systems", sub: "IB · contracts · NPS", x: 9, y: 50, kind: "data", detail: "Install-base, contracts, software licensing, service cases and NPS data from disconnected enterprise systems." },
        { id: "bronze", label: "Bronze", sub: "raw · ADF", x: 27, y: 22, kind: "data", detail: "Azure Data Factory lands raw data in Delta Lake on Azure Data Lake Storage." },
        { id: "silver", label: "Silver", sub: "precedence", x: 27, y: 78, kind: "service", detail: "Cleansed, conformed data. A feature aggregation framework resolves conflicting attributes with order-of-precedence logic." },
        { id: "gold", label: "Gold", sub: "customer 360", x: 47, y: 50, kind: "data", detail: "A governed customer 360 model, catalogued in Unity Catalog." },
        { id: "rules", label: "Rules engine", sub: "eligibility", x: 67, y: 50, kind: "agent", detail: "A parameterised engine evaluates eligibility against configurable business rules for upgrades, replacements, training and renewals." },
        { id: "sf", label: "Salesforce", sub: "rest + analytics", x: 89, y: 30, kind: "service", detail: "Opportunities are pushed via REST APIs; CRM Analytics dashboards support lead discovery, funnel monitoring and win/loss analysis." },
        { id: "fb", label: "Win / loss", sub: "feedback", x: 89, y: 74, kind: "gate", detail: "Win/loss outcomes flow back to tune rules and improve recommendation quality." },
      ],
      edges: [["src", "bronze"], ["bronze", "silver"], ["silver", "gold"], ["gold", "rules"], ["rules", "sf"], ["sf", "fb"], ["fb", "rules"]],
      run: ["src", "bronze", "silver", "gold", "rules", "sf", "fb"],
    },
  },
  {
    slug: "channel-partner-jbp",
    title: "Channel Partner JBP Platform",
    kicker: "GenAI planning workspace",
    oneLiner:
      "An AI-powered Joint Business Planning workspace that assembles partner data, writes the insights and builds the deck, cutting prep from days to hours.",
    role: "GenAI Architect & stakeholder lead",
    team: "6 engineers",
    duration: "POC delivered, ongoing",
    outcome: "JBP preparation cut from days to hours",
    metrics: [
      { value: "Days → hours", label: "JBP preparation" },
      { value: "0", label: "manual slides" },
      { value: "1", label: "unified partner workspace" },
    ],
    context:
      "Partner Account Managers at a global healthcare technology leader run Joint Business Planning reviews with channel partners.",
    problem:
      "Before every review, managers spent significant time pulling data from CRM, data lakes, spreadsheets and presentations, then building insights and slides by hand.",
    approach: [
      {
        title: "Aggregate once",
        body: "Consolidated partner data from CRM and the data lake into a single partner workspace with KPI dashboards, analytics and readiness assessments.",
      },
      {
        title: "Generated insight, not generated text",
        body: "Real-time AI-generated performance summaries, opportunity identification and recommended actions, grounded in the partner's actual numbers.",
      },
      {
        title: "Planning as a workflow",
        body: "AI-assisted planning workflows for quarterly priorities and initiative tracking, so the plan lives in the system rather than in a slide.",
      },
      {
        title: "The deck builds itself",
        body: "Automated PowerPoint generation removed manual slide creation entirely.",
      },
      {
        title: "Built to scale",
        body: "A FastAPI backend with streaming AI responses, background processing and Redis caching, deployed on Kubernetes.",
      },
    ],
    results: [
      "JBP preparation reduced from days to hours.",
      "Manual slide creation eliminated through automated PowerPoint generation.",
      "A unified workspace replaced data gathering across multiple tools.",
    ],
    lessons: [
      "Users trust generated insight when every claim traces back to a number on the same screen.",
      "Automating the artefact people dread (the deck) is often the fastest path to adoption.",
      "Streaming responses make long AI tasks feel interactive rather than slow.",
    ],
    stack: [
      "Next.js", "React", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "Azure OpenAI",
      "PostgreSQL", "Redis", "Databricks", "Docker", "Kubernetes", "GitHub Actions", "Microsoft Graph APIs",
    ],
    diagram: {
      query: "prepare next quarter's joint business plan for a key partner",
      nodes: [
        { id: "sources", label: "Partner data", sub: "crm · lake · files", x: 9, y: 50, kind: "data", detail: "CRM records, data lake tables, spreadsheets and past presentations." },
        { id: "agg", label: "Aggregation", sub: "databricks", x: 28, y: 50, kind: "data", detail: "Databricks pipelines consolidate partner data into a consistent model." },
        { id: "api", label: "Backend", sub: "fastapi · redis", x: 48, y: 50, kind: "service", detail: "FastAPI with streaming responses, background jobs and Redis caching." },
        { id: "insight", label: "Insight agent", sub: "azure openai", x: 68, y: 20, kind: "agent", detail: "Generates performance summaries, opportunities and recommended actions grounded in the partner's data." },
        { id: "plan", label: "Planner", sub: "priorities", x: 68, y: 80, kind: "agent", detail: "AI-assisted quarterly priorities and initiative tracking." },
        { id: "ws", label: "Workspace", sub: "next.js", x: 90, y: 30, kind: "user", detail: "Unified partner workspace with KPI dashboards and readiness assessments." },
        { id: "ppt", label: "Deck", sub: "auto pptx", x: 90, y: 74, kind: "gate", detail: "Automated PowerPoint generation for the review, no manual slides." },
      ],
      edges: [["sources", "agg"], ["agg", "api"], ["api", "insight"], ["api", "plan"], ["insight", "ws"], ["plan", "ws"], ["insight", "ppt"], ["plan", "ppt"]],
      run: ["sources", "agg", "api", "insight", "plan", "ws", "ppt"],
    },
  },
  {
    slug: "account360",
    title: "Strategic Account Planner (Account360)",
    kicker: "Account intelligence · GenAI insights",
    oneLiner:
      "One account-centric workspace that pulls financials, install base, contracts, opportunities and cases together, then writes the executive summary and the plan.",
    role: "Solution Architect & BI Strategist",
    team: "6 engineers",
    duration: "Ongoing",
    outcome: "Account planning prep cut from hours to minutes",
    metrics: [
      { value: "Hours → min", label: "planning prep" },
      { value: "6", label: "data domains in one view" },
      { value: "O → S → A", label: "planning hierarchy" },
    ],
    context:
      "Strategic account managers at a global healthcare technology leader needed one place to assess account health, spot growth and build structured plans.",
    problem:
      "Financial performance, equipment footprint, service contracts, opportunities, support cases and organisational data lived in separate systems. Preparing a single account review took hours.",
    approach: [
      {
        title: "Lazy cache for enterprise data",
        body: "Designed a lazy-cache architecture that retrieves enterprise data on demand and stores normalised account views for low-latency access.",
      },
      {
        title: "A multi-tab account workspace",
        body: "Financials, install base, contracts, opportunities, support cases, contacts and strategic planning in one dashboard, with maps and charts.",
      },
      {
        title: "AI that writes the brief",
        body: "Generated executive summaries, risk identification and strategic action recommendations for each account.",
      },
      {
        title: "Planning with structure",
        body: "Objectives → Strategies → Actions planning workflows with progress tracking.",
      },
      {
        title: "Growth and risk signals",
        body: "Install-base opportunity identification for replacements and upgrades, plus contract renewal monitoring and risk flagging.",
      },
    ],
    results: [
      "Account planning preparation reduced from hours to minutes.",
      "Expiring contracts and replacement opportunities surfaced automatically.",
      "Enterprise-grade access with Entra ID, OAuth/OIDC and RBAC.",
    ],
    lessons: [
      "On-demand caching beats bulk replication when source systems are many and slow.",
      "A planning hierarchy turns AI suggestions into commitments someone owns.",
      "Security and identity are part of the architecture from day one, not a final checklist.",
    ],
    stack: [
      "Python", "FastAPI", "React", "Recharts", "Leaflet", "Azure OpenAI", "PostgreSQL",
      "Databricks", "Delta Lake", "Microsoft Entra ID", "OAuth/OIDC", "RBAC", "AWS EKS", "Kubernetes",
    ],
    diagram: {
      query: "brief me on the health of my top hospital account",
      nodes: [
        { id: "lake", label: "Enterprise data", sub: "databricks · delta", x: 9, y: 50, kind: "data", detail: "Financials, install base, contracts, opportunities, support cases and contacts." },
        { id: "cache", label: "Lazy cache", sub: "postgres", x: 29, y: 50, kind: "data", detail: "Retrieves on demand and stores normalised account views for low-latency access." },
        { id: "api", label: "API", sub: "fastapi · rbac", x: 49, y: 50, kind: "service", detail: "FastAPI services secured with Entra ID, OAuth/OIDC and role-based access control, running on EKS." },
        { id: "ai", label: "Insight agent", sub: "summaries · risk", x: 69, y: 20, kind: "agent", detail: "Executive summaries, risk identification and recommended strategic actions." },
        { id: "signals", label: "Signals", sub: "renewals · IB", x: 69, y: 80, kind: "agent", detail: "Contract renewal monitoring and install-base replacement or upgrade opportunities." },
        { id: "ui", label: "Workspace", sub: "react", x: 90, y: 34, kind: "user", detail: "Multi-tab account workspace with charts and maps." },
        { id: "plan", label: "Plan", sub: "O → S → A", x: 90, y: 74, kind: "gate", detail: "Objectives, strategies and actions with progress tracking." },
      ],
      edges: [["lake", "cache"], ["cache", "api"], ["api", "ai"], ["api", "signals"], ["ai", "ui"], ["signals", "ui"], ["ui", "plan"]],
      run: ["lake", "cache", "api", "ai", "signals", "ui", "plan"],
    },
  },
];

export type Project = {
  title: string;
  summary: string;
  role: string;
  outcome: string;
  tags: string[];
  era: "GenAI" | "Data" | "ML";
};

export const moreWork: Project[] = [
  {
    title: "Commercial Business Insights Platform",
    summary:
      "Enterprise agentic analytics: conversational analytics over enterprise databases, a RAG knowledge assistant, and specialised agents for opportunities, sales coaching, funnel and revenue intelligence.",
    role: "Solution Architect / GenAI Engineer",
    outcome: "Time to insight from weeks to seconds",
    tags: ["Agentic AI", "RAG", "Multi-Agent", "FastAPI", "React", "Databricks"],
    era: "GenAI",
  },
  {
    title: "GenAI Opportunity Prioritization Engine",
    summary:
      "Hybrid ranking: statistical scoring across asset lifecycle, whitespace, relationship strength and market context, then LLM re-ranking with personalised explanations for sales reps.",
    role: "Data Engineer, Solution Architect & BI Lead",
    outcome: "Explainable, prioritised opportunities (POC)",
    tags: ["PySpark", "LLMs", "Explainable AI", "Databricks"],
    era: "GenAI",
  },
  {
    title: "Healthcare Equipment Analytics",
    summary:
      "A 3D analytical framework for trade-in strategy: equipment health indices, customer segmentation and deal performance across AU/NZ.",
    role: "Data Scientist",
    outcome: "Data-driven trade-in pricing and timing",
    tags: ["PySpark", "Azure", "Power BI"],
    era: "Data",
  },
  {
    title: "Business Value Measurement Framework",
    summary:
      "KPI framework quantifying the impact of customer lifecycle programmes in Greater China: win-rate, renewal potential, whitespace and licence risk.",
    role: "Solution Designer & Analyst",
    outcome: "Repeatable value framework for leadership",
    tags: ["SQL", "Python", "Power BI"],
    era: "Data",
  },
  {
    title: "GRC Account 360",
    summary:
      "Account intelligence POC integrating ~30 enterprise datasets, with KPI design and an executive benchmarking deck. Approved for a Power BI POC and replicated in other markets.",
    role: "Solution Designer & Analyst",
    outcome: "Leadership approval to build",
    tags: ["Power BI", "SQL", "Customer 360"],
    era: "Data",
  },
  {
    title: "Fraud Transaction Detection",
    summary:
      "Ensemble of XGBoost and neural networks on 50+ engineered features, with drift detection and automated retraining.",
    role: "ML Engineer",
    outcome: "98%+ precision",
    tags: ["XGBoost", "Scikit-learn", "MLflow", "Flask"],
    era: "ML",
  },
  {
    title: "Face Recognition & Spoof Detection",
    summary:
      "Real-time face recognition for authentication, with anti-spoofing based on image distortion analysis against photo and video replay attacks.",
    role: "ML Engineer",
    outcome: "99%+ spoof detection accuracy",
    tags: ["OpenCV", "TensorFlow", "dlib"],
    era: "ML",
  },
];

export type Service = {
  name: string;
  duration: string;
  forWho: string;
  outcome: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    name: "AI Readiness Review",
    duration: "1–2 weeks",
    forWho: "Teams with GenAI ambition but no clear first use case, or a pilot that stalled.",
    outcome: "A ranked shortlist of use cases worth building, and the one to start with.",
    deliverables: [
      "Use-case inventory scored on value, feasibility and data readiness",
      "Data, risk and governance gap assessment",
      "Recommended first build with success metrics",
    ],
  },
  {
    name: "Agentic Blueprint",
    duration: "2–3 weeks",
    forWho: "Teams that know the workflow they want to automate and need an architecture that will survive production.",
    outcome: "A build-ready architecture your team (or mine) can execute.",
    deliverables: [
      "Agent roles, tools and permission model",
      "Data contracts and retrieval design",
      "Evaluation plan, guardrails and human approval points",
      "Cost and latency model, phased build plan",
    ],
  },
  {
    name: "Multi-Agent POC",
    duration: "4–6 weeks",
    forWho: "Teams that need proof on their own data before committing budget.",
    outcome: "A working system on your data, measured against agreed evals.",
    deliverables: [
      "Working multi-agent system on your data",
      "Eval dataset and scored results",
      "Stakeholder demo and go / no-go recommendation",
    ],
  },
  {
    name: "Production Build",
    duration: "Ongoing",
    forWho: "Teams taking a validated system to real users.",
    outcome: "An AI system in production that your team can own.",
    deliverables: [
      "Hardening, observability and cost controls",
      "Access control, audit trails and guardrails",
      "Documentation and handover to your team",
    ],
  },
];

export const principles = [
  { title: "Start from the process", body: "I decompose the business workflow before I write a prompt. Agents map to real roles and decisions." },
  { title: "Evals before agents", body: "Every system gets an evaluation set and success metrics before it gets features." },
  { title: "Permissions are architecture", body: "Role-based tool access, audit trails and human approval gates are designed in, not bolted on." },
  { title: "Ship where people work", body: "Outputs land in the CRM, the deck or the ticket, not in yet another chat window." },
];

export type Award = { name: string; type: "Recognition" | "Nomination"; date?: string; citation: string };

export const awards: Award[] = [
  {
    name: "Impact with Care",
    type: "Recognition",
    date: "2026",
    citation:
      "For exemplifying the client's culture of Impact with Care in execution and performance. Delivered GenAI solutions for commercial use cases like CLUE and SPC Agents; end-to-end thinking helped build innovative POCs that were presented to and acknowledged by market leaders.",
  },
  {
    name: "Eureka",
    type: "Recognition",
    date: "Mar 2025",
    citation:
      "Exceptional creativity and innovation in generative AI: Databricks Genie integration, custom UI development and enterprise AI solution deployment.",
  },
  {
    name: "Kaizen",
    type: "Recognition",
    date: "Sep 2025",
    citation:
      "Commitment to excellence and continuous improvement, with innovative solutions and leadership setting new standards.",
  },
  {
    name: "Kaizen",
    type: "Recognition",
    date: "Mar 2024",
    citation:
      "Designed a robust framework using design and coding best practices for the CLV programme, generating high-quality leads from scattered sources while mentoring the team.",
  },
  {
    name: "Begin With Trust",
    type: "Recognition",
    date: "Jan 2023",
    citation:
      "Trustworthy and reliable, earning the trust of team and client stakeholders and setting the example for leading with trust.",
  },
  {
    name: "Kaizen",
    type: "Nomination",
    citation:
      "Continuous improvement, upskilling, innovation in generative AI, mentoring peers and establishing reusable frameworks.",
  },
  {
    name: "Torch Bearer",
    type: "Nomination",
    citation:
      "Visionary leadership of the CLV team, translating complex requirements into actionable insight and driving consistent delivery.",
  },
  {
    name: "Torch Bearer",
    type: "Nomination",
    citation:
      "Managing multiple workstreams, coordinating releases and maintaining delivery quality under pressure.",
  },
  {
    name: "Torch Bearer",
    type: "Nomination",
    citation:
      "Supportive leadership and coaching, creating a positive team culture and helping team members achieve strong outcomes.",
  },
];

export type Testimonial = { quote: string; short: string; name: string; title: string; relation: string };

export const testimonials: Testimonial[] = [
  {
    name: "Rajagopal Srinivasan",
    title: "IT Principal Data Scientist",
    relation: "Client stakeholder",
    short:
      "The solution was exceptionally well designed and delivered within an aggressive timeline, significantly exceeding stakeholder expectations.",
    quote:
      "The solution was exceptionally well designed and delivered within an aggressive timeline, significantly exceeding stakeholder expectations. What distinguishes Tarun is his ability to deeply understand business needs, often extending beyond stated requirements to identify opportunities that create additional value. His combination of technical expertise, domain knowledge, and solution-oriented thinking consistently results in outcomes that exceed expectations. Throughout the project, Tarun effectively managed multiple technical workstreams simultaneously, provided leadership across the team, and remained a trusted point of contact for resolving complex business and analytics challenges. Beyond delivery excellence, Tarun has become a recognized subject matter expert within the commercial analytics domain, frequently supporting stakeholders, guiding technical decisions, and contributing to innovation programs involving advanced analytics and generative AI.",
  },
  {
    name: "Srikant Akkiraju",
    title: "Head of Commercial IT & SAP PMO",
    relation: "Client stakeholder",
    short:
      "His end-to-end thinking helped build innovative products as POC and demonstrate value to the Sales Excellence team.",
    quote:
      "Tarun was phenomenal in delivering Gen AI solutions for Commercial solutions like CLUE and SPC Agents; his end-to-end thinking helped IR & Commercial to build innovative products as POC and demonstrate value to the Sales Excellence team. These demos were presented and acknowledged by market leaders.",
  },
];

export const skills = [
  { group: "Agentic & GenAI", items: ["Multi-agent systems", "LangGraph", "LangChain", "OpenAI Agents SDK", "MCP", "Tool calling", "RAG", "Text-to-SQL", "Prompt engineering", "LLM evaluation"] },
  { group: "Models & platforms", items: ["Azure OpenAI", "OpenAI API", "Claude", "Vector search", "ChromaDB"] },
  { group: "Data", items: ["PySpark", "Databricks", "Delta Lake", "Unity Catalog", "Azure Data Factory", "PostgreSQL", "Redis", "SQL"] },
  { group: "Engineering", items: ["Python", "FastAPI", "React", "Next.js", "TypeScript", "Docker", "Kubernetes", "AWS EKS", "CI/CD"] },
  { group: "Leadership", items: ["Solution architecture", "Technical leadership", "Stakeholder management", "GenAI strategy", "Mentorship"] },
];

export const flagship = {
  name: "Enterprise Agentic Operations Platform",
  status: "In progress",
  pitch:
    "An open reference platform for running business processes with governed agent teams: plan, act on enterprise data, verify, and ask a human before anything irreversible happens.",
  why: [
    "Most enterprise agent pilots stall between demo and production because permissions, evaluation, auditability and cost are treated as afterthoughts.",
    "This platform makes those concerns first-class, so a new business process can be onboarded as configuration plus a few tools, not a new project.",
  ],
  pillars: [
    { title: "Planner + specialist agents", body: "A planner decomposes the request and routes work to specialist agents for data, knowledge and analysis." },
    { title: "Governed tool registry", body: "Tools exposed over MCP with role-based permissions, rate limits and per-tool audit logging." },
    { title: "Eval harness", body: "Golden datasets, regression evals and LLM-as-judge scoring wired into CI." },
    { title: "Human approval gates", body: "Configurable checkpoints before any irreversible or high-impact action." },
    { title: "Observability & cost", body: "Traces, token and cost accounting, and latency budgets per run." },
  ],
  diagram: {
    query: "reconcile open purchase orders against invoices and flag exceptions",
    nodes: [
      { id: "req", label: "Request", sub: "process trigger", x: 8, y: 50, kind: "user", detail: "A business process trigger: a user request, a schedule or an event." },
      { id: "plan", label: "Planner", sub: "decompose", x: 26, y: 50, kind: "agent", detail: "Decomposes the process into steps and assigns specialist agents." },
      { id: "data", label: "Data agent", sub: "text-to-sql", x: 46, y: 18, kind: "agent", detail: "Queries enterprise systems through governed, read-scoped tools." },
      { id: "know", label: "Knowledge", sub: "rag", x: 46, y: 50, kind: "data", detail: "Retrieves policies, contracts and procedures with citations." },
      { id: "act", label: "Action agent", sub: "mcp tools", x: 46, y: 82, kind: "agent", detail: "Proposes write actions via MCP tools, each checked against role permissions." },
      { id: "eval", label: "Verifier", sub: "evals", x: 68, y: 50, kind: "service", detail: "Checks evidence consistency, policy compliance and confidence before anything proceeds." },
      { id: "gate", label: "Human gate", sub: "approve", x: 90, y: 50, kind: "gate", detail: "A human approves irreversible actions. Every decision lands in the audit trail." },
    ],
    edges: [["req", "plan"], ["plan", "data"], ["plan", "know"], ["plan", "act"], ["data", "eval"], ["know", "eval"], ["act", "eval"], ["eval", "gate"]],
    run: ["req", "plan", "data", "know", "act", "eval", "gate"],
  } satisfies Diagram,
  roadmap: [
    { phase: "01", title: "Architecture & spec", detail: "Reference architecture, agent contracts, permission model and eval strategy.", status: "In progress" },
    { phase: "02", title: "Core runtime", detail: "Planner, specialist agents and MCP tool registry on a sample enterprise dataset.", status: "Planned" },
    { phase: "03", title: "Evals & guardrails", detail: "Golden datasets, regression evals in CI, approval gates and audit trail.", status: "Planned" },
    { phase: "04", title: "Live public demo", detail: "A hosted demo you can run end-to-end on synthetic enterprise data.", status: "Planned" },
    { phase: "05", title: "Open source release", detail: "Code, docs and a write-up of the design decisions.", status: "Planned" },
  ],
};

// Hidden until content is provided; see /now and /uses.
export const now: { updated: string; items: string[] } = { updated: "", items: [] };
export const uses: { group: string; items: string[] }[] = [];
