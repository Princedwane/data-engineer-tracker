import { useState, useEffect } from "react";

const PHASES = [
  {
    id: "p0",
    title: "Phase 0",
    subtitle: "Project Architecture & Environment",
    color: "#6366f1",
    purpose: "Understand the full project blueprint before writing a single line of code. Set up your local development environment, understand the architecture, and prepare your tools.",
    technologies: ["Docker", "Git/GitHub", "VS Code", "Draw.io", "Linux/Terminal"],
    items: [
      "Understand the full telecom project architecture",
      "Understand what each phase builds and why",
      "Install Docker and Docker Compose",
      "Install Git and configure GitHub",
      "Set up VS Code with required extensions",
      "Create GitHub repository for the project",
      "Create initial project folder structure",
      "Draw the initial architecture diagram",
      "Write the initial README.md",
      "Define the telecom business scenario clearly",
    ],
    acceptance: [
      "GitHub repo exists with proper structure",
      "Docker is running on your machine",
      "Architecture diagram exists",
      "README explains the project",
    ],
  },
  {
    id: "p1",
    title: "Phase 1",
    subtitle: "Data Sources & Data Modeling",
    color: "#0ea5e9",
    purpose: "Design the data before building the pipelines. Understand what telecom data looks like, define the source systems, and design the data models that the entire project will be built around.",
    technologies: ["MySQL", "Draw.io/dbdiagram.io", "SQL", "Excel/CSV"],
    items: [
      "Understand telecom data domains — customers, usage, billing, events",
      "Define all source tables: customers, subscriptions, usage, transactions",
      "Design the MySQL source schema (OLTP model)",
      "Install and configure MySQL locally",
      "Create the telecom source database in MySQL",
      "Generate realistic synthetic telecom data",
      "Load synthetic data into MySQL",
      "Validate data loaded correctly",
      "Document the source data model",
      "Understand difference between OLTP and OLAP models",
    ],
    acceptance: [
      "MySQL running locally with telecom database",
      "All source tables created and populated",
      "Data model diagram exists",
      "Can query data via SQL",
    ],
  },
  {
    id: "p2",
    title: "Phase 2",
    subtitle: "REST APIs & Data Ingestion",
    color: "#10b981",
    purpose: "Build the ingestion component that pulls data from REST APIs — simulating how telecom companies receive data from external systems like network providers, payment gateways, and customer portals.",
    technologies: ["Python", "FastAPI", "Requests", "JSON", "Pydantic"],
    items: [
      "Understand what a REST API is and HTTP methods",
      "Understand JSON structure and parsing",
      "Understand API authentication (API keys, Bearer tokens)",
      "Build a simple FastAPI mock telecom API",
      "Build a Python API client to call the API",
      "Handle API errors and retries",
      "Handle rate limiting",
      "Validate API response schema with Pydantic",
      "Store raw API responses to local storage",
      "Write unit tests for the API client",
      "Document the API ingestion pipeline",
    ],
    acceptance: [
      "Mock telecom API running locally",
      "Python client successfully retrieves data",
      "Errors are handled gracefully",
      "Raw data is stored correctly",
      "Tests pass",
      "README documents this component",
    ],
  },
  {
    id: "p3",
    title: "Phase 3",
    subtitle: "MySQL Database Ingestion",
    color: "#f59e0b",
    purpose: "Extract data from the MySQL source database into the pipeline. This is the batch ingestion path — simulating how real telecom companies extract data from their operational databases.",
    technologies: ["Python", "SQLAlchemy", "MySQL Connector", "Pandas", "PyMySQL"],
    items: [
      "Understand batch vs real-time ingestion",
      "Understand full load vs incremental load",
      "Connect Python to MySQL using SQLAlchemy",
      "Extract all telecom source tables",
      "Implement incremental extraction using timestamps",
      "Handle extraction errors and logging",
      "Store extracted data as Parquet files",
      "Validate extracted data row counts and schema",
      "Understand CDC (Change Data Capture) concepts",
      "Write tests for the extraction pipeline",
      "Document the MySQL ingestion component",
    ],
    acceptance: [
      "Python extracts all MySQL tables successfully",
      "Incremental load works correctly",
      "Data is stored as Parquet",
      "Validation checks pass",
      "Tests pass",
    ],
  },
  {
    id: "p4",
    title: "Phase 4",
    subtitle: "Kafka & Real-Time Streaming",
    color: "#ef4444",
    purpose: "Add real-time event streaming to the platform. Simulate telecom network events, customer activity, and usage data flowing in real-time — like a live production telecom system.",
    technologies: ["Apache Kafka", "Docker", "Python kafka-python", "Zookeeper", "Kafka UI"],
    items: [
      "Understand what Kafka is and why it exists",
      "Understand Topics, Partitions, Producers, Consumers",
      "Understand Consumer Groups and offsets",
      "Run Kafka locally using Docker Compose",
      "Create telecom Kafka topics",
      "Build a Python Producer — simulate telecom events",
      "Build a Python Consumer — read telecom events",
      "Understand message serialization (JSON/Avro)",
      "Handle Consumer errors and retries",
      "Understand Kafka retention and replay",
      "Monitor Kafka using Kafka UI",
      "Write tests for producer and consumer",
      "Document the streaming component",
    ],
    acceptance: [
      "Kafka running in Docker",
      "Producer sends telecom events successfully",
      "Consumer reads events correctly",
      "Errors are handled",
      "Kafka UI shows topics and messages",
      "Tests pass",
    ],
  },
  {
    id: "p5",
    title: "Phase 5",
    subtitle: "Spark / PySpark Processing",
    color: "#8b5cf6",
    purpose: "Process large volumes of telecom data at scale using Apache Spark. Handle both batch processing of historical data and stream processing of real-time Kafka events.",
    technologies: ["Apache Spark", "PySpark", "Spark Structured Streaming", "Docker"],
    items: [
      "Understand what Spark is and why it exists",
      "Understand RDDs, DataFrames, Datasets",
      "Understand Spark architecture — Driver, Executors",
      "Run Spark locally using Docker",
      "Process telecom batch data with PySpark",
      "Read Parquet files with Spark",
      "Apply transformations — filter, join, aggregate",
      "Write processed data back to Parquet",
      "Connect Spark to Kafka for streaming",
      "Process real-time telecom events with Structured Streaming",
      "Understand watermarking and late data handling",
      "Optimize Spark jobs — partitioning, caching",
      "Write tests for Spark transformations",
      "Document the processing component",
    ],
    acceptance: [
      "Spark processes telecom batch data correctly",
      "Streaming job reads from Kafka successfully",
      "Transformations produce correct output",
      "Parquet files are written correctly",
      "Tests pass",
    ],
  },
  {
    id: "p6",
    title: "Phase 6",
    subtitle: "Data Validation & Data Quality",
    color: "#06b6d4",
    purpose: "Ensure data entering and leaving your pipelines is correct, complete, and trustworthy. Bad data produces wrong insights — validation is not optional in production.",
    technologies: ["Great Expectations", "Python", "Pydantic", "Pandas"],
    items: [
      "Understand why data quality matters",
      "Understand data quality dimensions — completeness, accuracy, consistency",
      "Install and configure Great Expectations",
      "Define expectations for telecom customer data",
      "Define expectations for telecom usage data",
      "Run validation suites against your data",
      "Handle validation failures — alert vs reject vs quarantine",
      "Build a data quality report",
      "Integrate validation into the ingestion pipeline",
      "Log data quality results",
      "Document the data quality framework",
    ],
    acceptance: [
      "Great Expectations suites defined for all datasets",
      "Validation runs automatically in the pipeline",
      "Failed records are handled correctly",
      "Data quality report is generated",
      "Tests pass",
    ],
  },
  {
    id: "p7",
    title: "Phase 7",
    subtitle: "Data Lake & Parquet",
    color: "#f97316",
    purpose: "Build the storage layer of your data platform. A Data Lake stores raw and processed data in an organized, scalable way — the foundation for analytics and ML.",
    technologies: ["MinIO (local S3)", "Parquet", "Python", "PyArrow", "boto3"],
    items: [
      "Understand what a Data Lake is",
      "Understand Data Lake zones — Raw, Cleaned, Curated",
      "Understand why Parquet is used instead of CSV",
      "Run MinIO locally (S3-compatible storage)",
      "Create Data Lake bucket structure",
      "Write telecom data to MinIO as Parquet",
      "Read Parquet files from MinIO with Spark",
      "Implement partitioning strategy — by date, customer segment",
      "Understand the difference between Data Lake and Data Warehouse",
      "Document the Data Lake architecture",
    ],
    acceptance: [
      "MinIO running locally",
      "All telecom data stored as partitioned Parquet",
      "Spark reads from MinIO correctly",
      "Data Lake zones are properly organized",
    ],
  },
  {
    id: "p8",
    title: "Phase 8",
    subtitle: "Apache Iceberg / Lakehouse",
    color: "#14b8a6",
    purpose: "Upgrade the Data Lake to a Lakehouse using Apache Iceberg. Iceberg adds ACID transactions, schema evolution, time travel, and partition evolution to your Parquet files.",
    technologies: ["Apache Iceberg", "Spark", "MinIO", "PyIceberg"],
    items: [
      "Understand what a Lakehouse is",
      "Understand why plain Parquet has limitations",
      "Understand what Apache Iceberg solves",
      "Understand ACID transactions in a Lakehouse",
      "Understand schema evolution with Iceberg",
      "Understand time travel and snapshot queries",
      "Configure Spark with Iceberg",
      "Create Iceberg tables for telecom data",
      "Write telecom data to Iceberg tables",
      "Perform schema evolution on a live table",
      "Use time travel to query historical snapshots",
      "Understand partition evolution",
      "Document the Lakehouse architecture",
    ],
    acceptance: [
      "Iceberg tables created for telecom datasets",
      "Schema evolution works without data loss",
      "Time travel queries work correctly",
      "Spark reads and writes Iceberg correctly",
    ],
  },
  {
    id: "p9",
    title: "Phase 9",
    subtitle: "Data Warehouse & Dimensional Modeling",
    color: "#84cc16",
    purpose: "Build the analytical layer of the platform. A Data Warehouse stores modeled, optimized data for fast reporting and BI. This is where business users query data.",
    technologies: ["DuckDB (local warehouse)", "SQL", "Star Schema", "Dimensional Modeling"],
    items: [
      "Understand what a Data Warehouse is",
      "Understand OLAP vs OLTP",
      "Understand Star Schema — Fact and Dimension tables",
      "Understand Slowly Changing Dimensions (SCD)",
      "Design the telecom Star Schema",
      "Create Fact tables — fact_usage, fact_billing, fact_churn",
      "Create Dimension tables — dim_customer, dim_date, dim_product",
      "Load modeled data into DuckDB",
      "Validate dimensional model with SQL queries",
      "Understand Snowflake Schema vs Star Schema",
      "Document the dimensional model",
    ],
    acceptance: [
      "Star schema designed and documented",
      "All fact and dimension tables created",
      "Data loaded into DuckDB correctly",
      "SQL queries return correct business metrics",
    ],
  },
  {
    id: "p10",
    title: "Phase 10",
    subtitle: "SQL Analytics",
    color: "#ec4899",
    purpose: "Use SQL to answer real telecom business questions. This is where the data platform produces actual business value — insights that drive decisions.",
    technologies: ["DuckDB", "SQL", "Python"],
    items: [
      "Write SQL to calculate total active customers",
      "Write SQL to calculate monthly revenue",
      "Write SQL to calculate churn rate by segment",
      "Write SQL to calculate ARPU (Average Revenue Per User)",
      "Write SQL for customer tenure analysis",
      "Write SQL for contract type distribution",
      "Write SQL for payment method analysis",
      "Write SQL for service adoption rates",
      "Write SQL for month-over-month revenue growth",
      "Write SQL for customer cohort analysis",
      "Document all SQL analytics queries",
    ],
    acceptance: [
      "All business questions answered with SQL",
      "Results are validated against source data",
      "Queries are documented and readable",
    ],
  },
  {
    id: "p11",
    title: "Phase 11",
    subtitle: "dbt — Data Build Tool",
    color: "#64748b",
    purpose: "Replace raw SQL scripts with dbt — the industry standard for analytics engineering. dbt adds version control, testing, documentation, and lineage to your SQL transformations.",
    technologies: ["dbt Core", "SQL", "Jinja", "YAML", "DuckDB adapter"],
    items: [
      "Understand what dbt is and why it exists",
      "Understand dbt models — staging, intermediate, mart",
      "Install dbt Core with DuckDB adapter",
      "Initialize dbt project for telecom",
      "Create staging models for source tables",
      "Create intermediate models — cleaning and joining",
      "Create mart models — final business metrics",
      "Add dbt tests — not_null, unique, relationships",
      "Generate dbt documentation",
      "Understand dbt lineage graph",
      "Run dbt in CI/CD pipeline",
      "Document the dbt project",
    ],
    acceptance: [
      "dbt project initialized and running",
      "All staging, intermediate, mart models exist",
      "dbt tests all pass",
      "dbt docs generated and readable",
      "Lineage graph shows full data flow",
    ],
  },
  {
    id: "p12",
    title: "Phase 12",
    subtitle: "Machine Learning — Churn Prediction",
    color: "#dc2626",
    purpose: "Add intelligence to the platform by building a customer churn prediction model. This is a real telecom use case — predicting which customers are likely to leave so the business can retain them.",
    technologies: ["Python", "Scikit-learn", "Pandas", "MLflow", "Jupyter"],
    items: [
      "Understand the churn prediction problem",
      "Explore and understand the telecom churn dataset",
      "Feature engineering for churn prediction",
      "Handle class imbalance",
      "Train baseline model — Logistic Regression",
      "Train advanced model — Random Forest / XGBoost",
      "Evaluate model — precision, recall, F1, AUC-ROC",
      "Track experiments with MLflow",
      "Build churn prediction pipeline",
      "Generate churn scores for all customers",
      "Store predictions in the Data Warehouse",
      "Document the ML pipeline",
    ],
    acceptance: [
      "Churn model trained and evaluated",
      "Model performance metrics documented",
      "MLflow tracks all experiments",
      "Predictions stored for BI consumption",
      "ML pipeline is reproducible",
    ],
  },
  {
    id: "p13",
    title: "Phase 13",
    subtitle: "Airflow Orchestration",
    color: "#7c3aed",
    purpose: "Orchestrate all pipelines with Apache Airflow. Instead of running scripts manually, Airflow schedules, monitors, and manages dependencies between all pipeline components automatically.",
    technologies: ["Apache Airflow", "Docker", "Python", "DAGs"],
    items: [
      "Understand what Airflow is and why it exists",
      "Understand DAGs, Tasks, Operators, Sensors",
      "Run Airflow locally using Docker",
      "Create a DAG for MySQL ingestion pipeline",
      "Create a DAG for API ingestion pipeline",
      "Create a DAG for Spark processing",
      "Create a DAG for dbt transformations",
      "Create a DAG for ML churn scoring",
      "Add dependencies between DAGs",
      "Handle task failures and retries",
      "Set up scheduling — daily, hourly runs",
      "Monitor pipeline runs in Airflow UI",
      "Document all DAGs",
    ],
    acceptance: [
      "Airflow running in Docker",
      "All pipeline DAGs created",
      "DAGs run successfully on schedule",
      "Dependencies are correct",
      "Failures trigger retries correctly",
    ],
  },
  {
    id: "p14",
    title: "Phase 14",
    subtitle: "Docker & Containerization",
    color: "#0d9488",
    purpose: "Containerize all components so the entire platform runs consistently on any machine. Docker makes the environment reproducible and is the foundation for deploying to cloud later.",
    technologies: ["Docker", "Docker Compose", "Dockerfile", "Docker Hub"],
    items: [
      "Understand what Docker is and why it exists",
      "Understand containers vs virtual machines",
      "Understand Dockerfile — build your own image",
      "Understand Docker Compose — multi-container setup",
      "Write Dockerfiles for all Python components",
      "Build Docker Compose file for full platform",
      "Run MySQL in Docker",
      "Run Kafka in Docker",
      "Run Spark in Docker",
      "Run Airflow in Docker",
      "Run MinIO in Docker",
      "Run the full platform with one command",
      "Document Docker setup",
    ],
    acceptance: [
      "Full platform starts with docker-compose up",
      "All services communicate correctly",
      "Environment is reproducible on any machine",
      "README documents how to start the platform",
    ],
  },
  {
    id: "p15",
    title: "Phase 15",
    subtitle: "Testing",
    color: "#f59e0b",
    purpose: "Add automated tests to every component. Tests ensure that when you change something, you know immediately if you broke something else. No production data platform exists without tests.",
    technologies: ["pytest", "Great Expectations", "dbt tests", "unittest.mock"],
    items: [
      "Understand unit tests vs integration tests vs end-to-end tests",
      "Write unit tests for API ingestion",
      "Write unit tests for MySQL extraction",
      "Write unit tests for Spark transformations",
      "Write unit tests for data validation",
      "Write unit tests for ML feature engineering",
      "Write integration test for full ingestion pipeline",
      "Write integration test for full processing pipeline",
      "Add dbt schema tests",
      "Add Great Expectations validation tests",
      "Measure test coverage",
      "Document testing strategy",
    ],
    acceptance: [
      "All unit tests pass",
      "Integration tests pass",
      "dbt tests pass",
      "Test coverage above 70%",
      "Testing strategy documented",
    ],
  },
  {
    id: "p16",
    title: "Phase 16",
    subtitle: "Git/GitHub & CI/CD",
    color: "#6366f1",
    purpose: "Apply professional version control practices and automate testing and deployment with CI/CD. Every professional data engineering team uses CI/CD — it prevents broken code from reaching production.",
    technologies: ["Git", "GitHub", "GitHub Actions", "pytest", "YAML"],
    items: [
      "Understand Git branching strategy — main, develop, feature branches",
      "Apply GitFlow to the telecom project",
      "Write meaningful commit messages",
      "Use Pull Requests for all changes",
      "Create GitHub Actions workflow for testing",
      "Run pytest automatically on every push",
      "Run dbt tests automatically",
      "Run Great Expectations automatically",
      "Add linting — flake8, black",
      "Add type checking — mypy",
      "Set up branch protection rules",
      "Document CI/CD pipeline",
    ],
    acceptance: [
      "GitHub Actions runs on every PR",
      "All tests pass in CI",
      "Linting passes",
      "Main branch is protected",
      "CI/CD pipeline documented",
    ],
  },
  {
    id: "p17",
    title: "Phase 17",
    subtitle: "AWS Cloud Architecture",
    color: "#0ea5e9",
    purpose: "Map the entire local architecture to AWS cloud services. Understand how each local tool maps to a managed AWS service and how to think about cloud-scale deployment.",
    technologies: ["AWS S3", "AWS RDS", "AWS MSK", "AWS Glue", "AWS Redshift", "AWS IAM"],
    items: [
      "Understand AWS core concepts — regions, AZs, VPC",
      "Map local MySQL to AWS RDS",
      "Map local MinIO to AWS S3",
      "Map local Kafka to Amazon MSK",
      "Map local Spark to AWS Glue / EMR concepts",
      "Map local DuckDB warehouse to Amazon Redshift",
      "Map local Airflow to Amazon MWAA",
      "Understand AWS IAM — roles, policies, least privilege",
      "Understand VPC, security groups, subnets",
      "Understand S3 storage classes and cost",
      "Draw the AWS architecture diagram",
      "Document cloud architecture decisions",
    ],
    acceptance: [
      "Every local component has AWS equivalent identified",
      "AWS architecture diagram exists",
      "IAM roles and permissions designed",
      "Architecture decisions documented with trade-offs",
    ],
  },
  {
    id: "p18",
    title: "Phase 18",
    subtitle: "Terraform / Infrastructure as Code",
    color: "#10b981",
    purpose: "Define all infrastructure as code using Terraform. Instead of clicking in the AWS console, you write code that creates and manages infrastructure — reproducible, version-controlled, and automated.",
    technologies: ["Terraform", "AWS", "HCL", "Terraform Cloud"],
    items: [
      "Understand what Infrastructure as Code is",
      "Understand why Terraform exists",
      "Install Terraform locally",
      "Understand Terraform providers, resources, state",
      "Write Terraform to create S3 bucket",
      "Write Terraform to create RDS MySQL instance",
      "Write Terraform to create VPC and security groups",
      "Write Terraform to create IAM roles",
      "Understand Terraform state management",
      "Understand Terraform plan vs apply vs destroy",
      "Organize Terraform into modules",
      "Document Terraform configuration",
    ],
    acceptance: [
      "Terraform creates AWS infrastructure successfully",
      "All resources defined as code",
      "Terraform state is managed correctly",
      "Modules are organized and reusable",
      "README documents how to deploy",
    ],
  },
  {
    id: "p19",
    title: "Phase 19",
    subtitle: "Observability & Monitoring",
    color: "#ec4899",
    purpose: "Add visibility into the health of every pipeline component. You cannot fix what you cannot see — observability tells you what is broken, why, and when it started failing.",
    technologies: ["Prometheus", "Grafana", "Great Expectations", "Airflow", "Python logging"],
    items: [
      "Understand observability — metrics, logs, traces",
      "Add structured logging to all Python components",
      "Set up Prometheus for metrics collection",
      "Set up Grafana for dashboards",
      "Monitor Kafka consumer lag",
      "Monitor Spark job performance",
      "Monitor Airflow pipeline health",
      "Monitor data freshness — is data late?",
      "Set up alerts for pipeline failures",
      "Set up alerts for data quality failures",
      "Build an operations dashboard in Grafana",
      "Document monitoring strategy",
    ],
    acceptance: [
      "Structured logging in all components",
      "Grafana dashboard shows pipeline health",
      "Alerts fire when pipelines fail",
      "Data freshness is monitored",
      "Monitoring strategy documented",
    ],
  },
  {
    id: "p20",
    title: "Phase 20",
    subtitle: "Security, PII, Governance & Lineage",
    color: "#84cc16",
    purpose: "Protect customer data, implement access controls, and maintain data lineage. Telecom data contains PII — personal data must be handled legally, securely, and with full audit trails.",
    technologies: ["Python", "AWS IAM", "dbt", "Great Expectations", "Apache Atlas concepts"],
    items: [
      "Identify all PII fields in telecom data",
      "Implement PII masking and pseudonymization",
      "Implement column-level encryption for sensitive fields",
      "Define data access policies",
      "Implement role-based access control",
      "Document data lineage — where does each field come from?",
      "Build data catalog for telecom datasets",
      "Understand GDPR and data retention policies",
      "Implement data retention and deletion",
      "Audit log all data access",
      "Document security and governance framework",
    ],
    acceptance: [
      "All PII fields identified and protected",
      "Access control implemented",
      "Data lineage documented",
      "Data catalog exists",
      "Security framework documented",
    ],
  },
  {
    id: "p21",
    title: "Phase 21",
    subtitle: "Cloud Cost Optimization",
    color: "#f97316",
    purpose: "Understand and control AWS cloud costs. Cloud is expensive if not managed — cost optimization is a real skill that data engineers are expected to have.",
    technologies: ["AWS Cost Explorer", "AWS Budgets", "Terraform", "S3 Intelligent Tiering"],
    items: [
      "Understand AWS pricing model — pay per use",
      "Estimate cost of the telecom architecture",
      "Use AWS Cost Explorer to analyze costs",
      "Set up AWS Budgets and alerts",
      "Optimize S3 costs — storage classes, lifecycle policies",
      "Optimize RDS costs — instance sizing, reserved instances",
      "Optimize data transfer costs",
      "Right-size compute resources",
      "Use Spot instances where appropriate",
      "Document cost optimization decisions",
    ],
    acceptance: [
      "Architecture cost estimated",
      "AWS Budgets configured",
      "At least 3 cost optimization measures implemented",
      "Cost decisions documented",
    ],
  },
  {
    id: "p22",
    title: "Phase 22",
    subtitle: "Final Production Integration",
    color: "#7c3aed",
    purpose: "Integrate all components into one cohesive, working, end-to-end platform. This is the final assembly — every piece built in previous phases must work together seamlessly.",
    technologies: ["All previous technologies combined"],
    items: [
      "Run full end-to-end pipeline from source to BI",
      "Validate data flows correctly through all stages",
      "Confirm Airflow orchestrates all pipelines",
      "Confirm monitoring and alerting works end-to-end",
      "Run all tests — unit, integration, dbt, GE",
      "Confirm CI/CD pipeline passes",
      "Fix all integration issues",
      "Performance test the full pipeline",
      "Security review of the full platform",
      "Final architecture diagram — updated and complete",
    ],
    acceptance: [
      "Full pipeline runs end-to-end without manual intervention",
      "All tests pass",
      "Monitoring shows green",
      "Architecture diagram is current and accurate",
    ],
  },
  {
    id: "p23",
    title: "Phase 23",
    subtitle: "Portfolio, Documentation & Interview Prep",
    color: "#0d9488",
    purpose: "Present your project professionally to the world and prepare to defend every technical decision in a job interview. The project is only valuable if you can explain and sell it.",
    technologies: ["GitHub", "Markdown", "Draw.io", "LinkedIn"],
    items: [
      "Write professional README.md for the entire project",
      "Write README for every major component",
      "Create architecture diagrams — high level and detailed",
      "Create a data flow diagram",
      "Document all design decisions with trade-offs",
      "Record a demo video walking through the platform",
      "Publish project to GitHub with clean commit history",
      "Add project to LinkedIn and portfolio",
      "Practice all 20 interview questions from the prompt",
      "Practice explaining architecture in simple terms",
      "Prepare answers for production scenario questions",
      "Mock interview — defend every technical decision",
    ],
    acceptance: [
      "GitHub repo is professional and complete",
      "All documentation exists",
      "Architecture diagrams are clear",
      "Can answer all 20 interview questions confidently",
      "Demo video exists",
    ],
  },
];

const STORAGE_KEY = "de_project_tracker_v1";

export default function DETracker() {
  const [checked, setChecked] = useState({});
  const [activePhase, setActivePhase] = useState(null);
  const [activeTab, setActiveTab] = useState("checklist");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const result = await window.storage.get(STORAGE_KEY);
        if (result) setChecked(JSON.parse(result.value));
      } catch {}
      setLoaded(true);
    })();
  }, []);

  const save = async (next) => {
    try { await window.storage.set(STORAGE_KEY, JSON.stringify(next)); } catch {}
  };

  const toggle = (phaseId, idx) => {
    const key = `${phaseId}_${idx}`;
    const next = { ...checked, [key]: !checked[key] };
    setChecked(next);
    save(next);
  };

  const phaseProgress = (phase) => {
    const done = phase.items.filter((_, i) => checked[`${phase.id}_${i}`]).length;
    return { done, total: phase.items.length, pct: Math.round((done / phase.items.length) * 100) };
  };

  const totalDone = PHASES.reduce((a, p) => a + phaseProgress(p).done, 0);
  const totalItems = PHASES.reduce((a, p) => a + p.items.length, 0);
  const totalPct = Math.round((totalDone / totalItems) * 100);

  if (!loaded) return <div style={{ color: "#fff", padding: 40, textAlign: "center" }}>Loading...</div>;

  const active = activePhase ? PHASES.find(p => p.id === activePhase) : null;

  const BAR_W = 120;

  return (
    <div style={{ minHeight: "100vh", background: "#09090b", fontFamily: "'Inter', system-ui, sans-serif", color: "#e4e4e7" }}>

      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)", borderBottom: "1px solid #27272a", padding: "20px 24px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          {active && (
            <button onClick={() => setActivePhase(null)} style={{ background: "none", border: "none", color: "#a1a1aa", fontSize: 12, cursor: "pointer", marginBottom: 10, padding: 0 }}>
              ← Back to overview
            </button>
          )}
          <div style={{ fontSize: 10, letterSpacing: 3, color: "#6366f1", marginBottom: 4, textTransform: "uppercase", fontWeight: 600 }}>
            Telecom Real-Time Data Platform & Customer Intelligence System
          </div>
          <h1 style={{ margin: "0 0 4px", fontSize: active ? 20 : 24, fontWeight: 700, color: "#fff" }}>
            {active ? `${active.title}: ${active.subtitle}` : "Data Engineering Project Roadmap"}
          </h1>
          {!active && (
            <div style={{ marginTop: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 12, color: "#a1a1aa" }}>{totalDone} of {totalItems} tasks completed across 24 phases</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: "#6366f1" }}>{totalPct}% Overall</span>
              </div>
              <div style={{ height: 8, background: "#1e1e2e", borderRadius: 99, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${totalPct}%`, background: "linear-gradient(90deg, #6366f1, #06b6d4)", borderRadius: 99, transition: "width 0.4s" }} />
              </div>
            </div>
          )}
        </div>
      </div>

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "20px 24px 60px" }}>

        {/* Phase Detail */}
        {active && (() => {
          const { done, total, pct } = phaseProgress(active);
          return (
            <div>
              {/* Progress ring + bar */}
              <div style={{ background: "#18181b", border: `1px solid ${active.color}33`, borderRadius: 12, padding: "18px 22px", marginBottom: 20, display: "flex", gap: 20, alignItems: "center" }}>
                <div style={{ width: 60, height: 60, borderRadius: "50%", background: `conic-gradient(${active.color} ${pct * 3.6}deg, #27272a 0deg)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <div style={{ width: 46, height: 46, borderRadius: "50%", background: "#18181b", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: active.color }}>{pct}%</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, color: "#a1a1aa", marginBottom: 8 }}>{done} of {total} tasks completed</div>
                  <div style={{ height: 6, background: "#27272a", borderRadius: 99, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${pct}%`, background: active.color, borderRadius: 99, transition: "width 0.3s" }} />
                  </div>
                </div>
              </div>

              {pct === 100 && (
                <div style={{ background: `${active.color}15`, border: `1px solid ${active.color}44`, borderRadius: 10, padding: "12px 18px", marginBottom: 16, fontSize: 14, color: active.color, fontWeight: 600, textAlign: "center" }}>
                  Phase Complete! 🎉
                </div>
              )}

              {/* Tabs */}
              <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
                {["checklist", "purpose", "acceptance"].map(tab => (
                  <button key={tab} onClick={() => setActiveTab(tab)} style={{
                    padding: "7px 16px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 600, textTransform: "capitalize",
                    background: activeTab === tab ? active.color : "#27272a",
                    color: activeTab === tab ? "#fff" : "#a1a1aa",
                  }}>{tab}</button>
                ))}
              </div>

              {/* Checklist Tab */}
              {activeTab === "checklist" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {active.items.map((item, i) => {
                    const key = `${active.id}_${i}`;
                    const isDone = !!checked[key];
                    return (
                      <div key={i} onClick={() => toggle(active.id, i)} style={{
                        display: "flex", alignItems: "flex-start", gap: 12, padding: "12px 14px", borderRadius: 8, cursor: "pointer",
                        background: isDone ? `${active.color}10` : "#18181b",
                        border: `1px solid ${isDone ? active.color + "33" : "#27272a"}`,
                        transition: "all 0.15s",
                      }}>
                        <div style={{ width: 20, height: 20, borderRadius: 5, flexShrink: 0, marginTop: 1, border: `2px solid ${isDone ? active.color : "#3f3f46"}`, background: isDone ? active.color : "transparent", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.15s" }}>
                          {isDone && <span style={{ color: "#fff", fontSize: 11, fontWeight: 700 }}>✓</span>}
                        </div>
                        <span style={{ fontSize: 13, lineHeight: 1.5, color: isDone ? "#52525b" : "#e4e4e7", textDecoration: isDone ? "line-through" : "none" }}>
                          {item}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Purpose Tab */}
              {activeTab === "purpose" && (
                <div>
                  <div style={{ background: "#18181b", border: `1px solid ${active.color}33`, borderRadius: 10, padding: "18px 20px", marginBottom: 16 }}>
                    <div style={{ fontSize: 11, letterSpacing: 2, color: active.color, marginBottom: 8, textTransform: "uppercase", fontWeight: 600 }}>Purpose</div>
                    <p style={{ fontSize: 14, lineHeight: 1.7, color: "#d4d4d8", margin: 0 }}>{active.purpose}</p>
                  </div>
                  <div style={{ background: "#18181b", border: "1px solid #27272a", borderRadius: 10, padding: "18px 20px" }}>
                    <div style={{ fontSize: 11, letterSpacing: 2, color: "#71717a", marginBottom: 12, textTransform: "uppercase", fontWeight: 600 }}>Technologies</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {active.technologies.map((tech, i) => (
                        <span key={i} style={{ padding: "4px 12px", borderRadius: 6, background: `${active.color}15`, border: `1px solid ${active.color}33`, fontSize: 12, color: active.color, fontWeight: 500 }}>{tech}</span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Acceptance Tab */}
              {activeTab === "acceptance" && (
                <div style={{ background: "#18181b", border: `1px solid ${active.color}33`, borderRadius: 10, padding: "18px 20px" }}>
                  <div style={{ fontSize: 11, letterSpacing: 2, color: active.color, marginBottom: 12, textTransform: "uppercase", fontWeight: 600 }}>Acceptance Criteria — Phase is DONE when:</div>
                  {active.acceptance.map((item, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 10 }}>
                      <span style={{ color: active.color, fontSize: 16, flexShrink: 0 }}>◆</span>
                      <span style={{ fontSize: 13, color: "#d4d4d8", lineHeight: 1.5 }}>{item}</span>
                    </div>
                  ))}
                </div>
              )}

              <button onClick={() => setActivePhase(null)} style={{ marginTop: 24, padding: "10px 20px", borderRadius: 8, background: "#27272a", border: "none", color: "#e4e4e7", fontSize: 13, cursor: "pointer" }}>
                ← Back to overview
              </button>
            </div>
          );
        })()}

        {/* Main Grid */}
        {!active && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: 12 }}>
            {PHASES.map((phase) => {
              const { done, total, pct } = phaseProgress(phase);
              const complete = pct === 100;
              return (
                <div key={phase.id} onClick={() => { setActivePhase(phase.id); setActiveTab("checklist"); }}
                  style={{ background: "#18181b", border: `1px solid ${complete ? phase.color + "55" : "#27272a"}`, borderRadius: 12, padding: "16px 18px", cursor: "pointer", transition: "border-color 0.2s", position: "relative", overflow: "hidden" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = phase.color + "66"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = complete ? phase.color + "55" : "#27272a"}
                >
                  {complete && (
                    <div style={{ position: "absolute", top: 10, right: 10, background: phase.color, borderRadius: "50%", width: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#fff", fontWeight: 700 }}>✓</div>
                  )}
                  <div style={{ fontSize: 10, letterSpacing: 2, color: phase.color, marginBottom: 3, textTransform: "uppercase", fontWeight: 600 }}>{phase.title}</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#fff", marginBottom: 2, paddingRight: complete ? 24 : 0 }}>{phase.subtitle}</div>
                  <div style={{ fontSize: 11, color: "#52525b", marginBottom: 12 }}>{total} tasks</div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                    <span style={{ fontSize: 11, color: "#71717a" }}>{done}/{total}</span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: phase.color }}>{pct}%</span>
                  </div>
                  <div style={{ height: 4, background: "#27272a", borderRadius: 99, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${pct}%`, background: phase.color, borderRadius: 99 }} />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
