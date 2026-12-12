// All site content lives here. Every figure comes from the portfolio page this site
// replaced or from the CVs. Do not add numbers that are not in those sources.

export type VisualId =
  | "sensor" | "chemistry" | "trips" | "evals" | "headline" | "plantpulse" | "metrics"
  | "saemas" | "uspto" | "forecast" | "uplift" | "lakehouse" | "rag" | "failure";

export type Link = { label: "Code" | "Demo"; href: string };

export type Project = {
  id: string;
  category: string;
  title: string;
  context: string;
  stack: string[];
  summary: string; // one sentence on what it does
  badges: string[]; // 2 or 3 outcome badges
  links: Link[];
  note?: string; // shown when there is no public link
  roles: RoleId[]; // role lenses this project fits
  visual: VisualId;
  visualAlt: string;
};

export type RoleId = "ds" | "ai" | "ae" | "de";

// One role switcher ("Pick a lens") with four role lenses plus All.
export const roles: { id: "all" | RoleId; label: string; summary: string }[] = [
  { id: "all", label: "All", summary: "Every project, in the default order. Pick a role to see the projects that fit it first." },
  { id: "ds", label: "Data Scientist", summary: "Experiments, forecasting, survival and risk models, explained with SHAP so people can act on them. Tools: statsmodels, scikit-learn, XGBoost, LightGBM, lifelines." },
  { id: "ai", label: "AI Engineer", summary: "RAG assistants and tool-using agents, with evaluations that decide what ships. Tools: LangChain, LangGraph, MCP, PyTorch, Hugging Face, Bedrock." },
  { id: "ae", label: "Analytics Engineer", summary: "Modeled tables and metric definitions that dashboards, analysts and agents read the same way. Tools: dbt, MetricFlow, Snowflake, DuckDB, SQL, Power BI." },
  { id: "de", label: "Data Engineer", summary: "Batch and streaming pipelines with data-quality checks, reconciliation and tests. Tools: Airflow, Kafka, Spark, Databricks, Delta Lake, Azure, AWS." },
];

export const site = {
  name: "Israel Omoniyi",
  initials: "IO",
  title: "Data Scientist",
  email: "israel.omoniyi.ds@gmail.com",
  linkedin: "https://www.linkedin.com/in/omoniyi-israel",
  description:
    "Israel Omoniyi, data scientist. Data pipelines, anomaly detection, data validation and LLM evaluation for energy operations and engineering consulting.",
};

export const hero = {
  valueStatement: "I ship data pipelines, anomaly detection and LLM tools that engineers rely on.",
  chips: [
    { value: "5+", label: "years in data" },
    { value: "22%", label: "reported cut in unplanned downtime" },
    { value: "99.9%", label: "match with expert review" },
  ],
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Stack", href: "#stack" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

// Architecture strip. Every tool named here appears in the CVs or the earlier portfolio page.
export const architecture = {
  title: "Architecture · plant and lab data to decisions",
  columns: [
    { kind: "Source", nodes: [{ name: "AVEVA PI historian", sub: "sensor readings" }, { name: "SAP", sub: "equipment and maintenance" }, { name: "Lab results", sub: "Azure Blob Storage" }, { name: "Vehicle GPS trips", sub: "client data" }] },
    { kind: "Transport", nodes: [{ name: "Azure Blob ingestion", sub: "pipeline" }, { name: "Databricks", sub: "PySpark · Delta Lake" }] },
    { kind: "Models", nodes: [{ name: "Anomaly detection", sub: "SPC ±3σ · Azure Kubernetes" }, { name: "Validation engine", sub: "200+ pytest checks" }, { name: "RAG assistant", sub: "LangGraph · MCP" }] },
    { kind: "Delivery", nodes: [{ name: "FastAPI service", sub: "Docker" }, { name: "Power BI", sub: "dashboards" }, { name: "Azure DevOps", sub: "CI/CD" }] },
  ],
  caption: "The shape of the systems below: plant and lab data in, three checked models, results delivered as APIs and dashboards.",
};

export const problems = [
  { title: "Data pipelines", line: "Azure Blob ingestion for a validation engine, and a layered Databricks lakehouse unifying 1,200+ assets.", to: "lakehouse" },
  { title: "Anomaly detection", line: "±3σ process control on 50,000+ daily sensor readings across 12 offshore wells.", to: "tulcan-anomaly" },
  { title: "Data quality", line: "200+ pytest checks, plus completeness, uniqueness, validity and referential-integrity rules with an exception table.", to: "ghd-validation" },
  { title: "LLM evaluation", line: "Incident Agent Evals went from 4/20 to 20/20 behind a CI gate.", to: "incident-evals" },
  { title: "RAG", line: "An SOP-grounded assistant that returns cited evidence and routes low-confidence answers to expert review.", to: "ghd-rag" },
  { title: "GIS and spatial", line: "GeoPandas joins and DBSCAN lifted trip attribution from 15% to 50%+ on 66,543 trips.", to: "ghd-trips" },
];

export const flagship: Project[] = [
  {
    id: "headline-ab", roles: ["ds"], category: "Experimentation · public demo", title: "Headline A/B Testing at Scale", context: "Open source",
    stack: ["Python", "SciPy", "statsmodels", "Bayesian"],
    summary: "Frequentist and Bayesian analysis of every Upworthy headline test from 2013 to 2015, with an interactive lab you can run in the browser.",
    badges: ["690 → 230 apparent winners after correction", "6,529 comparisons", "1,825 real experiments"],
    links: [{ label: "Code", href: "https://github.com/omoissy/headline-ab-testing" }, { label: "Demo", href: "https://omoissy.github.io/headline-ab-testing/" }],
    visual: "headline", visualAlt: "Diagram: 690 apparent winners narrow to 230 after multiple-comparison correction.",
  },
  {
    id: "tulcan-anomaly", roles: ["ds"], category: "Industrial anomaly detection", title: "Sensor anomaly detection", context: "Tulcan Energy Resources · 2023 to 2025",
    stack: ["Python", "AVEVA PI", "Azure Kubernetes", "FastAPI", "Docker"],
    summary: "Statistical process control on plant-historian sensor readings, deployed on Azure Kubernetes, with an equipment risk score for 1,200+ assets served through FastAPI.",
    badges: ["22% reported cut in unplanned downtime", "12 offshore wells", "50,000+ daily readings"],
    links: [], note: "Professional work, no public code",
    visual: "sensor", visualAlt: "Diagram: a sensor signal inside ±3σ control limits with one reading flagged outside the band.",
  },
  {
    id: "ghd-validation", roles: ["ae"], category: "Data quality", title: "Chemistry data validation engine", context: "GHD · 2026",
    stack: ["Python", "SQL", "Azure Blob", "Azure DevOps", "pytest"],
    summary: "Azure Blob ingestion and automated data-quality checks for a team validation engine that codifies the lab's SQL rules as documented Python.",
    badges: ["99.9% match with expert review", "3,499 of 3,503 records", "200+ pytest checks"],
    links: [], note: "Professional work, no public code",
    visual: "chemistry", visualAlt: "Diagram: records pass through a rule check; 3,499 of 3,503 match expert review.",
  },
  {
    id: "ghd-trips", roles: ["ds"], category: "Geospatial analytics", title: "Connected-vehicle trip attribution", context: "GHD · 2026",
    stack: ["Python", "GeoPandas", "DBSCAN", "Spatial joins"],
    summary: "Spatial joins and DBSCAN clustering that tie heavy-vehicle trip endpoints to land parcels, with a 100 m nearest-parcel fallback.",
    badges: ["15% → 50%+ endpoints attributed", "66,543 GPS trips", "All 5 study questions answered"],
    links: [], note: "Professional work, no public code",
    visual: "trips", visualAlt: "Diagram: GPS trip endpoints clustered and matched to land parcels within 100 m.",
  },
  {
    id: "incident-evals", roles: ["ai"], category: "LLM evaluation · public repo", title: "Incident Agent Evals", context: "Open source",
    stack: ["Python", "pytest", "OpenAI-compatible API", "GitHub Actions"],
    summary: "A regression suite for an incident-triage agent with deterministic graders and a per-PR report that attributes a score change to the prompt, model or tools.",
    badges: ["4/20 → 20/20 incidents passing", "CI gate on every change", "Frozen baseline"],
    links: [{ label: "Code", href: "https://github.com/omoissy/incident-agent-evals" }],
    visual: "evals", visualAlt: "Bar chart: prompt v1 passes 4 of 20 incidents, prompt v2 passes 20 of 20; a CI gate checks every change.",
  },
  {
    id: "ghd-rag", roles: ["ai"], category: "RAG · LLM evaluation", title: "SOP-grounded RAG assistant", context: "GHD · 2026",
    stack: ["LangChain", "LangGraph", "MCP", "FAISS", "Pydantic"],
    summary: "An assistant that answers from the lab's procedures, calls deterministic validation tools through a custom MCP server and routes low-confidence answers to expert review.",
    badges: ["5-tier LLM evaluation", "4 acceptance tests", "Cited evidence"],
    links: [], note: "Professional work, no public code",
    visual: "rag", visualAlt: "Diagram: a question retrieves procedure passages, a validation tool checks the answer, and low confidence goes to expert review.",
  },
];

export const moreProjects: Project[] = [
  {
    id: "plantpulse", roles: ["ae"], category: "Analytics engineering", title: "PlantPulse", context: "Open source",
    stack: ["dbt Core", "DuckDB", "MetricFlow", "Elementary", "Streamlit"],
    summary: "Uptime, MTBF and MTTR for a turbofan fleet modeled in dbt, with a Streamlit dashboard and a KPI tool behind an MCP server.",
    badges: ["265,256 engine cycles", "dbt star schema", "MetricFlow metrics"],
    links: [{ label: "Code", href: "https://github.com/omoissy/plantpulse" }],
    visual: "plantpulse", visualAlt: "Diagram: a star schema with a fact table of engine cycles joined to dimension tables.",
  },
  {
    id: "metrics-agent", roles: ["ai"], category: "Semantic layer and agents", title: "Metrics Agent with Generated UI", context: "Open source",
    stack: ["FastAPI", "React", "dbt", "SLayer", "DuckDB"],
    summary: "A chat app that answers metric questions only through a SLayer query over dbt marts and replies with a generated chart or table.",
    badges: ["20/20 eval questions answered", "SQL rejected", "DuckDB opened read-only"],
    links: [{ label: "Code", href: "https://github.com/omoissy/metrics-agent-genui" }],
    visual: "metrics", visualAlt: "Diagram: a question goes through the semantic layer and comes back as a chart.",
  },
  {
    id: "sae-mas", roles: [], category: "LLM interpretability · GWU capstone", title: "SAE-MAS: Multi-Agent LLM Interpretability", context: "GWU capstone · 2026",
    stack: ["PyTorch", "Hugging Face", "Gemma 3", "Qwen3", "AWS EC2"],
    summary: "A Solver-Critic multi-agent LLM pipeline on parallel AWS GPU workers, followed by linear probes and causal tests with matched random controls.",
    badges: ["0.84 vs 0.62 balanced accuracy", "101,168 episodes"],
    links: [], note: "Research in progress",
    visual: "saemas", visualAlt: "Bar chart: probe on hidden states reaches 0.84 balanced accuracy versus 0.62 for text alone.",
  },
  {
    id: "demand-forecast", roles: [], category: "Forecasting", title: "Demand forecasting", context: "Tulcan Energy Resources · 2023 to 2025",
    stack: ["LightGBM", "PySpark", "AWS EMR"],
    summary: "LightGBM forecasts on multi-year supply and inventory data, guiding inventory positioning and procurement.",
    badges: ["18% → 9% backtested weekly MAPE", "PySpark on AWS EMR"],
    links: [], note: "Professional work, no public code",
    visual: "forecast", visualAlt: "Diagram: weekly MAPE falls from 18% to 9% after the LightGBM forecast.",
  },
  {
    id: "onboarding-uplift", roles: [], category: "Experimentation · uplift", title: "Onboarding experiment and uplift targeting", context: "GHD · 2026",
    stack: ["Snowflake", "Amplitude", "Python", "Uplift modeling"],
    summary: "Analysis of a randomized onboarding A/B test, then constrained uplift models that pick which segments to target.",
    badges: ["+6.2% relative lift in 7-day conversion", "210,000 users", "80% of incremental conversions at 40% reach"],
    links: [], note: "Professional work, no public code",
    visual: "uplift", visualAlt: "Diagram: treatment group conversion 6.2% higher than control.",
  },
  {
    id: "lakehouse", roles: ["de"], category: "Data engineering", title: "Governed lakehouse for asset data", context: "Tulcan Energy Resources · 2023 to 2025",
    stack: ["Databricks", "PySpark", "Delta Lake", "SAP"],
    summary: "A layered Databricks lakehouse joining SAP, production and equipment data into one master asset model, with quality checks and an exception table.",
    badges: ["1,200+ assets unified", "4 types of quality check"],
    links: [], note: "Professional work, no public code",
    visual: "lakehouse", visualAlt: "Diagram: raw, transformation and curated layers feeding one master asset table.",
  },
  {
    id: "failure-prediction", roles: [], category: "Predictive maintenance", title: "Failure prediction in production", context: "GetOil Integrated Services · 2020 to 2023",
    stack: ["Python", "SQL", "Docker", "CI/CD", "Tableau"],
    summary: "Failure-prediction models packaged in Docker and deployed through CI/CD with data checks, drift detection and retraining.",
    badges: ["10+ emerging failure conditions flagged", "20-KPI management view"],
    links: [], note: "Professional work, no public code",
    visual: "failure", visualAlt: "Diagram: a risk score rising over time and crossing a threshold before failure.",
  },
  {
    id: "uspto", roles: [], category: "Big data · GWU team project", title: "USPTO Patent Intelligence", context: "GWU team project · 2026",
    stack: ["Apache Spark", "Python", "GeoPandas", "Quarto"],
    summary: "My part: the Spark and Python geospatial pipeline, CPC trend analysis, the H01L semiconductor case study and applicant profiling.",
    badges: ["99.1% geocoding success", "493,942 location records", "62.9% of filings in 5 regions"],
    links: [], note: "Team project",
    visual: "uspto", visualAlt: "Diagram: patent locations geocoded onto a map with regional clusters.",
  },
];

export const alsoOnGithub = [
  {
    title: "NYC 311 Streaming Pipeline",
    roles: ["de"] as RoleId[],
    blurb: "Airflow, Kafka, Spark Structured Streaming and Cassandra on real NYC 311 requests.",
    href: "https://github.com/omoissy/nyc311-streaming-pipeline",
  },
  {
    title: "Multi-Agent Work Queue",
    roles: [] as RoleId[],
    blurb: "Leases and fencing tokens so several agents share one task queue without duplicate work.",
    href: "https://github.com/omoissy/multi-agent-work-queue",
  },
];

export const lab = {
  title: "A/B test lab",
  blurb:
    "Explore all 1,825 Upworthy experiments, analyze your own test with frequentist and Bayesian methods, size a test, and watch peeking create false winners.",
  src: "https://omoissy.github.io/headline-ab-testing/",
};

export const experience = [
  {
    id: "exp-ghd",
    company: "GHD Services Inc.",
    role: "Data Scientist",
    dates: "May 2026 to present",
    bullets: [
      "Built the Azure Blob pipeline and 200+ pytest data-quality checks for a validation engine deployed through Azure DevOps CI/CD, matching expert review on 99.9% of records.",
      "Evaluated a randomized A/B test across 210,000 users with Snowflake SQL and Amplitude, measuring a 6.2% relative lift in 7-day conversion with guardrail metrics steady.",
      "Raised trip-endpoint attribution from 15% to over 50% on 66,543 GPS trips with GeoPandas spatial joins and DBSCAN.",
      "Developed an SOP-grounded RAG assistant that calls deterministic Python validation tools through a custom MCP server, tested with a five-tier LLM evaluation and 4 acceptance tests.",
      "Developed a Cox survival model on about 38,000 relay-battery records, estimating remaining useful life for a 10-year reliability outlook.",
    ],
  },
  {
    id: "exp-tulcan",
    company: "Tulcan Energy Resources",
    role: "Data Scientist",
    dates: "Jun 2023 to Dec 2025",
    bullets: [
      "Deployed anomaly detection on Azure Kubernetes over 50,000+ daily sensor readings across 12 offshore wells, supporting a reported 22% cut in unplanned downtime.",
      "Trained Random Forest and XGBoost models with SHAP explanations, contributing to a 15% reduction in costly physical well testing.",
      "Built LightGBM demand forecasts with PySpark on AWS EMR, cutting backtested weekly MAPE from 18% to 9%.",
      "Built a layered Databricks lakehouse on Delta Lake joining SAP, production and equipment data into one governed master asset model.",
      "Automated production reporting with Python, SQL and Power BI, saving an estimated 28 person-hours per week.",
    ],
  },
  {
    id: "exp-getoil",
    company: "GetOil Integrated Services",
    role: "Field Engineer & Operations Analyst",
    dates: "Dec 2020 to Jun 2023",
    bullets: [
      "Developed failure-prediction models from operational and maintenance data, identifying 10+ emerging equipment-failure conditions.",
      "Packaged the model in Docker and deployed it through CI/CD with data checks, drift detection and retraining.",
      "Built Tableau and Power BI dashboards with a 20-KPI management view, and automated reporting that improved inventory-processing efficiency by 50%.",
    ],
  },
  {
    id: "exp-seplat",
    company: "Seplat Energy",
    role: "Data Analytics Intern",
    dates: "Jan 2018 to Jul 2018",
    bullets: [
      "Built ARIMA forecasts for 10 wells to within 9.0% MAPE.",
      "Automated cleaning and consolidation of daily records in Python, cutting manual preparation by 93%.",
    ],
  },
];

export const education = [
  { school: "The George Washington University", degree: "M.S. in Data Science", detail: "GPA 3.95 · December 2026" },
  { school: "Covenant University", degree: "B.Eng. in Chemical Engineering", detail: "2019" },
];

export const publication =
  'Co-author, "Evacuation: A Critical Factor in Marginal Field Development, Tulcan Experience", SPE Nigeria NAICE 2025.';

export const stack = [
  { group: "Industrial data and pipelines", items: [
    { label: "AVEVA PI", to: "tulcan-anomaly" }, { label: "Azure Blob", to: "ghd-validation" }, { label: "Databricks", to: "lakehouse" },
    { label: "Delta Lake", to: "lakehouse" }, { label: "PySpark", to: "demand-forecast" }, { label: "SAP", to: "lakehouse" } ] },
  { group: "Models and statistics", items: [
    { label: "Anomaly detection", to: "tulcan-anomaly" }, { label: "LightGBM", to: "demand-forecast" }, { label: "A/B testing", to: "headline-ab" },
    { label: "Bayesian analysis", to: "headline-ab" }, { label: "Uplift modeling", to: "onboarding-uplift" }, { label: "SHAP", to: "exp-tulcan" }, { label: "Survival analysis (Cox)", to: "exp-ghd" } ] },
  { group: "LLMs and evaluation", items: [
    { label: "RAG", to: "ghd-rag" }, { label: "LangGraph", to: "ghd-rag" }, { label: "MCP", to: "ghd-rag" }, { label: "FAISS", to: "ghd-rag" },
    { label: "LLM evaluation", to: "incident-evals" }, { label: "PyTorch", to: "sae-mas" }, { label: "Hugging Face", to: "sae-mas" } ] },
  { group: "Spatial", items: [
    { label: "GeoPandas", to: "ghd-trips" }, { label: "DBSCAN", to: "ghd-trips" }, { label: "Spatial joins", to: "ghd-trips" } ] },
  { group: "Delivery and quality", items: [
    { label: "FastAPI", to: "tulcan-anomaly" }, { label: "Docker", to: "tulcan-anomaly" }, { label: "Azure Kubernetes", to: "tulcan-anomaly" },
    { label: "Azure DevOps", to: "ghd-validation" }, { label: "pytest", to: "ghd-validation" }, { label: "GitHub Actions", to: "incident-evals" } ] },
  { group: "Analytics engineering and BI", items: [
    { label: "dbt", to: "plantpulse" }, { label: "MetricFlow", to: "plantpulse" }, { label: "DuckDB", to: "plantpulse" },
    { label: "Streamlit", to: "plantpulse" }, { label: "Snowflake", to: "onboarding-uplift" }, { label: "Tableau", to: "failure-prediction" }, { label: "Power BI", to: "exp-getoil" } ] },
];

export const about = {
  paragraphs: [
    "I'm a data scientist with 5+ years across energy operations and engineering consulting. I build data pipelines, anomaly detection, validation engines and LLM tools for the engineers and lab teams who use them.",
    "I hold an M.S. in Data Science from George Washington University (GPA 3.95) and a B.Eng. in Chemical Engineering from Covenant University.",
  ],
  placeholder: "[Israel: add a personal line here]",
};

export const contact = {
  heading: "Contact",
  blurb: "Email or LinkedIn is the fastest way to reach me.",
};
