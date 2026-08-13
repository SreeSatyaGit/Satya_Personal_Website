// ─────────────────────────────────────────────────────────────
// Edit everything in this file to make the site yours.
// Nothing else needs to change for basic customization.
// ─────────────────────────────────────────────────────────────

const withBase = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

export const profile = {
  name: "Satya Nandivada",
  role: "Software Engineer",
  location: "Distributed Systems · Machine Learning",
  tagline:
    "I build secure, scalable platform services — authorization middleware, identity orchestration, and cloud-native infrastructure that hold up under real production traffic.",
  email: "sreesatyanandivada@gmail.com",
  phone: "207-252-2806",
  resumeUrl: withBase("/resume.pdf"),
  socials: [
    { label: "GitHub", href: "https://github.com/SreeSatyaGit" },
    { label: "Portfolio", href: "https://deepomap.com/satya" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/satya-nandivada-a5902b179" },
  ],
};

export const affiliations = [
  { name: "Techstars NYC", logo: withBase("/logos/techstars-nyc.jpeg") },
  { name: "NSF", logo: withBase("/logos/nsf.png") },
  { name: "NIH", logo: withBase("/logos/nih.png") },
  { name: "Conduent", logo: withBase("/logos/conduent.png") },
  { name: "Northeastern University", logo: withBase("/logos/northeastern.png") },
  { name: "Power Dime", logo: withBase("/logos/power-dime.png") },
  { name: "IEEE", logo: withBase("/logos/ieee.png") },
];

export const work = [
  {
    index: "01",
    name: "DeepOMAPNet",
    year: "2025 – 2026",
    type: "ML research · Computational biology",
    description:
      "Multi-task, multimodal Graph Attention Network with Transformer cross-attention fusion that predicts surface protein levels, classifies cell type, and flags AML directly from RNA — 95.2% AML classification accuracy across 205K+ single cells.",
    href: "https://github.com/SreeSatyaGit/doNET",
  },
  {
    index: "02",
    name: "MAPK/PI3K Resistance Model",
    year: "2023 – 2025",
    type: "Computational biology · Systems modeling",
    description:
      "Co-developed a 50-variable ODE model of the MAPK/PI3K pathway, predicting BRAF-inhibitor resistance mechanisms validated with Memorial Sloan Kettering; presented at ICSB 2024, IIT Bombay.",
    href: "https://github.com/SreeSatyaGit",
  },
  {
    index: "03",
    name: "Single-Cell Melanoma Pathway Analysis",
    year: "2023 – 2025",
    type: "Computational biology · R / Seurat",
    description:
      "R pipeline analyzing the GSE164897 melanoma scRNA-seq dataset under BRAF/MEK-inhibitor treatments — CCA batch integration, SCPA rank-based pathway enrichment, and pseudotime trajectory analysis of drug-resistance dynamics.",
    href: "https://github.com/SreeSatyaGit/Single-Cell-Melanoma-Analysis",
  },
  {
    index: "04",
    name: "CS5600 — Programming Assignment 2",
    year: "Northeastern MS coursework",
    type: "Systems programming · C / Linux",
    description:
      "Low-level systems programming assignment from Computer Systems (CS5600) at Northeastern — hands-on work with core OS-level concepts in a Linux/C environment.",
    href: "https://github.com/SreeSatyaGit/CS5600_PA2/tree/main/CS5600_ChenyiXiang-main",
  },
];

export const experience = [
  {
    role: "Software Architect — Machine Learning",
    org: "Power Dime · Techstars New York City",
    start: "Mar 2026",
    end: "Present",
    summary:
      "Own authorization architecture, identity onboarding orchestration, and an agentic AI tool-calling layer with server-side guardrails. Also built the ML-driven forecasting and bidding engine and the CI/CD pipeline (GitHub Actions, AWS OIDC, ECS Fargate).",
  },
  {
    role: "Software Engineer — Computational Biology",
    org: "DeepOMAP · Roux Institute, Northeastern University",
    start: "Mar 2025",
    end: "Mar 2026",
    summary:
      "Designed DeepOMAPNet, a multi-task multimodal GNN for CITE-seq genotype-to-phenotype mapping, plus the end-to-end ETL/QC pipeline and interpretability tooling behind it.",
  },
  {
    role: "Research Assistant — Computational Biology",
    org: "Northeastern University · Vanaja Systems Biology Lab",
    start: "Mar 2023",
    end: "May 2025",
    summary:
      "Co-developed a full ODE model of the MAPK/PI3K pathway with Memorial Sloan Kettering, fitting phosphoprotein time-course data and modeling BRAF/MEK-inhibitor resistance.",
  },
  {
    role: "Application Developer I",
    org: "Conduent Inc, Hyderabad",
    start: "Jul 2021",
    end: "Dec 2022",
    summary:
      "Improved Kafka ingestion reliability and PostgreSQL query performance on a 200GB+ transaction database; built React dashboards maintaining p99 under 200ms across 5M+ daily transactions.",
  },
];

export const skills = [
  "TypeScript / Node.js",
  "Java / Spring Boot",
  "AWS (ECS, Cognito, OIDC)",
  "Docker / Kubernetes",
  "PostgreSQL",
  "React.js",
  "GraphQL",
  "CI/CD",
  "PyTorch",
  "RBAC & Auth Design",
];

export const press = [
  {
    title: "AI tool aims to speed diagnosis for acute myeloid leukemia",
    source: "Northeastern Global News",
    date: "March 2026",
    description:
      "Covering a Roux Institute research effort on a patented AI diagnostic tool for AML, the piece notes DeepOMAP — the startup Satya co-founded with Prof. Kiran Vanaja — and credits Satya with building much of the underlying code powering the tool.",
    href: "https://news.northeastern.edu/2026/03/03/acute-myeloid-leukemia-ai-tool/",
  },
];

export const highlights = [
  {
    image: withBase("/techstars.jpg"),
    caption: "Accepted into Techstars New York City",
    detail: "Power Dime, Mar 2026",
  },
  {
    image: withBase("/icsb.jpg"),
    caption: "Presenting BRAF-resistance research at ICSB 2024",
    detail: "IIT Bombay — oral presentation",
  },
];

export const about = {
  paragraphs: [
    "I'm a software engineer focused on authorization, identity, and the distributed systems that keep them reliable under real production traffic — RBAC middleware, fault-tolerant onboarding orchestration, and REST APIs deployed on cloud-native infrastructure.",
    "I hold an MS in Electrical & Computer Engineering (Computer Networks and Security) from Northeastern University, and I've spent time building AI-enabled engineering tools — including permission-scoped agentic interfaces that let an LLM act safely within a user's existing access controls.",
  ],
};
