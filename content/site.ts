// All site content lives here. Every figure comes from the current portfolio page
// or the resume PDF in public/. Do not add numbers that are not in those sources.

export type VisualId =
  | "sensor"
  | "chemistry"
  | "trips"
  | "evals"
  | "headline"
  | "plantpulse"
  | "metrics"
  | "saemas"
  | "uspto"
  | "forecast"
  | "uplift"
  | "lakehouse";

export type Link = { label: "Code" | "Demo" | "Team repo"; href: string };

export type Project = {
  id: string;
  title: string;
  context: string; // employer or setting, shown small above the title
  problem: string; // one line
  did: string; // what he did
  result: { value: string; label: string }; // one outcome number
  stack: string[];
  links: Link[];
  visual: VisualId;
  visualAlt: string;
};

export const site = {
  name: "Israel Omoniyi",
  initials: "IO",
  title: "Data Scientist",
  // Shown on the current page. Remove or replace before publishing if needed.
  email: "israel.omoniyi.ds@gmail.com",
  linkedin: "https://www.linkedin.com/in/omoniyi-israel",
  github: "https://github.com/omoissy",
  resumePath: "/resume.pdf",
  description:
    "Data scientist with 5+ years in data across energy operations and engineering consulting. Models, pipelines and LLM evaluation people rely on.",
};

export const hero = {
  headline: "I turn messy industrial and business data into models and pipelines people rely on.",
  subline:
    "5+ years in data across energy operations and engineering consulting. M.S. in Data Science, George Washington University, GPA 3.95.",
  availability: "Available to start January 2027",
  diagram: ["Sensors", "Checks", "Model", "Alert"],
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const flagship: Project[] = [
  {
    id: "tulcan-anomaly",
    title: "Sensor anomaly detection",
    context: "Tulcan Energy Resources · 2023 to 2025",
    problem: "Equipment faults on 12 offshore wells were costing production as unplanned downtime.",
    did: "Applied ±3σ statistical process control to 50,000+ daily sensor readings from the AVEVA PI historian, deployed on Azure Kubernetes, alongside an equipment risk score for 1,200+ assets served through a Dockerized FastAPI service.",
    result: { value: "22%", label: "reported cut in unplanned downtime across 12 offshore wells" },
    stack: ["Python", "AVEVA PI", "Azure Kubernetes", "FastAPI", "Docker"],
    links: [],
    visual: "sensor",
    visualAlt: "Diagram: a sensor signal inside ±3σ control limits with one reading flagged outside the band.",
  },
  {
    id: "ghd-validation",
    title: "Chemistry data validation engine",
    context: "GHD · 2026",
    problem: "Lab chemistry results had to be checked against the lab's SQL rules before anyone could use them.",
    did: "Built the Azure Blob ingestion pipeline and 200+ pytest data-quality checks for a team validation engine deployed through Azure DevOps CI/CD, and codified the lab's SQL rules as documented Python.",
    result: { value: "99.9%", label: "match with chemist review (3,499 of 3,503 records)" },
    stack: ["Python", "SQL", "Azure Blob", "Azure DevOps", "pytest"],
    links: [],
    visual: "chemistry",
    visualAlt: "Diagram: records pass through a rule check; 3,499 of 3,503 match chemist review.",
  },
  {
    id: "ghd-trips",
    title: "Connected-vehicle trip attribution",
    context: "GHD · 2026",
    problem: "Most heavy-vehicle GPS trip endpoints could not be tied to a land parcel, so the client's study questions stayed open.",
    did: "Ran GeoPandas spatial joins and DBSCAN clustering on 66,543 heavy-vehicle GPS trips, with a 100 m nearest-parcel fallback, and answered all five of the client's study questions.",
    result: { value: "15% → 50%+", label: "trip endpoints attributed to land parcels, across 66,543 trips" },
    stack: ["Python", "GeoPandas", "DBSCAN", "Spatial joins"],
    links: [],
    visual: "trips",
    visualAlt: "Diagram: GPS trip endpoints clustered and matched to land parcels within 100 m.",
  },
  {
    id: "incident-evals",
    title: "Incident Agent Evals",
    context: "Open source · LLM evaluation",
    problem: "Prompt or model changes to an incident-triage agent could quietly break it, with no test to catch it.",
    did: "Built a regression suite with synthetic incidents, deterministic graders, a frozen baseline and a per-PR report that attributes a score change to the prompt, model or tools, enforced as a CI gate.",
    result: { value: "4/20 → 20/20", label: "incidents passing, prompt v1 to v2, enforced as a CI gate" },
    stack: ["Python", "pytest", "OpenAI-compatible API", "GitHub Actions"],
    links: [{ label: "Code", href: "https://github.com/omoissy/incident-agent-evals" }],
    visual: "evals",
    visualAlt: "Bar chart: prompt v1 passes 4 of 20 incidents, prompt v2 passes 20 of 20; a CI gate checks every change.",
  },
];

export const moreProjects: Project[] = [
  {
    id: "headline-ab",
    title: "Headline A/B Testing at Scale",
    context: "Open source · Experimentation",
    problem: "Many 'winning' headlines in real A/B tests are noise once you test thousands at once.",
    did: "Frequentist and Bayesian analysis of every Upworthy headline test from 2013 to 2015: power, sample-ratio checks, peeking simulations and winner's-curse shrinkage, with an interactive lab.",
    result: { value: "690 → 230", label: "apparent winners left after correction, across 6,529 comparisons in 1,825 experiments" },
    stack: ["Python", "SciPy", "statsmodels", "Bayesian"],
    links: [
      { label: "Code", href: "https://github.com/omoissy/headline-ab-testing" },
      { label: "Demo", href: "https://omoissy.github.io/headline-ab-testing/" },
    ],
    visual: "headline",
    visualAlt: "Diagram: 690 apparent winners narrow to 230 after multiple-comparison correction.",
  },
  {
    id: "plantpulse",
    title: "PlantPulse",
    context: "Open source · Analytics engineering",
    problem: "Fleet uptime, MTBF and MTTR need one governed definition that dashboards and tools read the same way.",
    did: "Modeled NASA C-MAPSS turbofan data into a dbt star schema with MetricFlow metrics, snapshots, data monitoring, a Streamlit dashboard and a KPI tool behind an MCP server.",
    result: { value: "265,256", label: "engine cycles modeled into a dbt star schema" },
    stack: ["dbt Core", "DuckDB", "MetricFlow", "Elementary", "Streamlit"],
    links: [{ label: "Code", href: "https://github.com/omoissy/plantpulse" }],
    visual: "plantpulse",
    visualAlt: "Diagram: a star schema with a fact table of engine cycles joined to dimension tables.",
  },
  {
    id: "metrics-agent",
    title: "Metrics Agent with Generated UI",
    context: "Open source · Semantic layer and agents",
    problem: "Chat assistants that write their own SQL give different answers to the same metric question.",
    did: "Built a chat app that answers metric questions only through a SLayer query over dbt marts and replies with a generated chart or table. SQL is rejected and DuckDB is opened read-only.",
    result: { value: "20/20", label: "eval questions answered through the governed semantic layer" },
    stack: ["FastAPI", "React", "dbt", "SLayer", "DuckDB"],
    links: [{ label: "Code", href: "https://github.com/omoissy/metrics-agent-genui" }],
    visual: "metrics",
    visualAlt: "Diagram: a question goes through the semantic layer and comes back as a chart.",
  },
  {
    id: "sae-mas",
    title: "SAE-MAS: Multi-Agent LLM Interpretability",
    context: "GWU capstone · 2026",
    problem: "Can you tell from a model's hidden states whether it will take a critic's feedback?",
    did: "Built a Solver-Critic multi-agent LLM pipeline on parallel AWS GPU workers that produced a 101,168-episode dataset, then ran linear probes and causal tests with matched random controls.",
    result: { value: "0.84", label: "balanced accuracy from hidden states, against 0.62 from text alone" },
    stack: ["PyTorch", "Hugging Face", "Gemma 3", "Qwen3", "AWS EC2"],
    links: [], // No link of any kind on this entry.
    visual: "saemas",
    visualAlt: "Bar chart: probe on hidden states reaches 0.84 balanced accuracy versus 0.62 for text alone.",
  },
  {
    id: "demand-forecast",
    title: "Demand forecasting",
    context: "Tulcan Energy Resources · 2023 to 2025",
    problem: "Inventory positioning and procurement planning needed more accurate weekly demand forecasts.",
    did: "Built LightGBM forecasts on multi-year supply and inventory data with PySpark on AWS EMR.",
    result: { value: "18% → 9%", label: "backtested weekly MAPE" },
    stack: ["LightGBM", "PySpark", "AWS EMR"],
    links: [],
    visual: "forecast",
    visualAlt: "Diagram: weekly MAPE falls from 18% to 9% after the LightGBM forecast.",
  },
  {
    id: "onboarding-uplift",
    title: "Onboarding experiment and uplift targeting",
    context: "GHD · 2026",
    problem: "Did a new onboarding flow actually lift conversion, and who should get the promotion?",
    did: "Analyzed a randomized A/B test with Snowflake SQL and Amplitude, then built constrained uplift models; persuadable segments kept 80% of incremental conversions at 40% reach.",
    result: { value: "+6.2%", label: "relative lift in 7-day conversion across 210,000 users" },
    stack: ["Snowflake", "Amplitude", "Python", "Uplift modeling"],
    links: [],
    visual: "uplift",
    visualAlt: "Diagram: treatment group conversion 6.2% higher than control.",
  },
  {
    id: "lakehouse",
    title: "Governed lakehouse for asset data",
    context: "Tulcan Energy Resources · 2023 to 2025",
    problem: "SAP, production and equipment data lived in separate systems with no single asset record.",
    did: "Built a layered Databricks lakehouse in PySpark and Spark SQL on Delta Lake, with completeness, uniqueness, validity and referential-integrity checks and an exception table.",
    result: { value: "1,200+", label: "assets unified into one governed master data model" },
    stack: ["Databricks", "PySpark", "Delta Lake", "SAP"],
    links: [],
    visual: "lakehouse",
    visualAlt: "Diagram: raw, transformation and curated layers feeding one master asset table.",
  },
  {
    id: "uspto",
    title: "USPTO Patent Intelligence",
    context: "GWU team project · 2026",
    problem: "Where is semiconductor patenting concentrated, and who files it?",
    did: "My part: the Spark and Python geospatial pipeline, CPC trend analysis, the H01L semiconductor case study and applicant profiling.",
    result: { value: "99.1%", label: "geocoding success on 493,942 patent location records" },
    stack: ["Apache Spark", "Python", "GeoPandas", "Quarto"],
    links: [],
    visual: "uspto",
    visualAlt: "Diagram: patent locations geocoded onto a map with regional clusters.",
  },
];

export const alsoOnGithub = [
  {
    title: "NYC 311 Streaming Pipeline",
    blurb: "Airflow, Kafka, Spark Structured Streaming and Cassandra on real NYC 311 requests.",
    href: "https://github.com/omoissy/nyc311-streaming-pipeline",
  },
  {
    title: "Multi-Agent Work Queue",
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
    company: "GHD Services Inc.",
    role: "Data Scientist",
    dates: "May 2026 to present",
    bullets: [
      "Built the Azure Blob pipeline and 200+ pytest data-quality checks for a validation engine deployed through Azure DevOps CI/CD, matching chemist review on 99.9% of records.",
      "Evaluated a randomized A/B test across 210,000 users with Snowflake SQL and Amplitude, measuring a 6.2% relative lift in 7-day conversion with guardrail metrics steady.",
      "Raised trip-endpoint attribution from 15% to over 50% on 66,543 GPS trips with GeoPandas spatial joins and DBSCAN.",
      "Developed an SOP-grounded RAG assistant that calls deterministic Python validation tools through a custom MCP server, tested with a five-tier LLM evaluation and 4 acceptance tests.",
      "Developed a Cox survival model on about 38,000 relay-battery records, estimating remaining useful life for a 10-year reliability outlook.",
    ],
  },
  {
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

export const skills = [
  {
    group: "Machine learning and statistics",
    items: ["Python", "scikit-learn", "XGBoost", "LightGBM", "Time series forecasting", "Survival analysis (Cox)", "Anomaly detection", "SHAP", "A/B testing", "Uplift modeling", "Bayesian analysis", "Pyomo MILP"],
  },
  {
    group: "Data engineering",
    items: ["SQL", "PySpark", "Spark SQL", "Databricks", "Delta Lake", "Airflow", "Kafka", "Postgres", "Data-quality testing", "Source-to-target reconciliation"],
  },
  {
    group: "Analytics engineering and BI",
    items: ["dbt", "MetricFlow", "Snowflake", "DuckDB", "Star schemas", "Power BI (DAX)", "Tableau", "Streamlit", "Amplitude", "GeoPandas"],
  },
  {
    group: "LLMs and agents",
    items: ["RAG", "LangChain", "LangGraph", "MCP servers", "LLM evaluation", "FAISS", "PyTorch", "Hugging Face", "LoRA fine-tuning", "Amazon Bedrock"],
  },
  {
    group: "Cloud and delivery",
    items: ["Azure (Blob, Synapse, DevOps)", "AWS (S3, EC2, EMR, Lambda)", "GCP (BigQuery)", "FastAPI", "Docker", "GitHub Actions", "pytest"],
  },
  {
    group: "Industrial data",
    items: ["AVEVA (OSIsoft) PI historian", "PI AF", "PI Vision", "SCADA", "SAP equipment and maintenance data"],
  },
];

export const contact = {
  heading: "Let's talk",
  blurb: "Hiring for data science, data engineering, analytics engineering or AI engineering? Email is the fastest way to reach me.",
};
