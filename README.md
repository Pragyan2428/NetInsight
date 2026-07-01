# 🛡️ NetInsight — Network Anomaly & Intrusion Analytics Dashboard

![Node.js](https://img.shields.io/badge/Backend-Node.js-339933?style=for-the-badge&logo=node.js)
![Express](https://img.shields.io/badge/Framework-Express.js-black?style=for-the-badge&logo=express)
![Frontend](https://img.shields.io/badge/Frontend-HTML%20%7C%20CSS%20%7C%20JS-orange?style=for-the-badge)
![EDA](https://img.shields.io/badge/Focus-EDA%20Only-lightgrey?style=for-the-badge)
![Security Analytics](https://img.shields.io/badge/Sector-Security%20Operations-red?style=for-the-badge)

## 📌 Project Overview

**NetInsight** is a full-stack **Network Anomaly & Intrusion Analytics Dashboard** built to give Security Operations Center (SOC) teams a **reproducible data workflow** for understanding network traffic behavior.

Instead of relying on a black-box predictive model, NetInsight focuses entirely on **exploratory data analysis (EDA)** — schema profiling, missing-value analysis, outlier detection, trend visualization, segmentation, and data-limitation assessment — so analysts can *understand* the data before any modeling decision is made.

Built with **HTML, CSS, JavaScript, Node.js, and Express.js**, the platform pairs a real backend analytics pipeline with an interactive, animated dashboard so that every chart and KPI is computed from live data rather than hardcoded values.

---

## 🎯 Problem Statement

> Create a reproducible data workflow for security operations teams to understand network anomaly and intrusion analytics — profiling schema, missingness, outliers, trends, segments, and data limitations, without training a predictive model.

SOC teams often work with raw, messy network log data that is hard to interpret at a glance. Without a structured profiling workflow, teams face:

* Unclear or inconsistent log schema
* Undetected missing or corrupted fields
* Hidden outliers that mask real anomalies
* No visibility into traffic trends over time
* Difficulty segmenting traffic by protocol, IP, or region
* No documented understanding of data limitations before analysis

NetInsight addresses this by turning raw network log datasets into a clean, explorable, and reproducible analytics workflow.

---

## 🚀 Key Features

### 🔹 Interactive Dashboard
* Responsive dashboard built with HTML, CSS, and JavaScript
* Smooth animations and transition effects
* Parallax scrolling sections for an engaging user experience
* Dynamic KPI cards with animated counters
* Interactive charts and visual analytics

### 🔹 Data Profiling
* Schema detection and profiling
* Dataset summary statistics
* Data type identification
* Column-level insights

### 🔹 Data Quality Analysis
* Missing value detection
* Duplicate record analysis
* Invalid data reporting
* Data limitation assessment

### 🔹 Network Analytics (EDA-only, no predictive modeling)
* Outlier detection
* Traffic trend visualization
* Protocol and IP-based segmentation
* Interactive filtering and exploration

### 🔹 Backend Integration
* RESTful APIs using Node.js & Express.js
* CSV file upload and processing
* Live analytics generation
* Reproducible data workflow

### 🔹 CSV Upload & Live Processing
* Upload any network log dataset
* Backend parses, cleans, and profiles the data on the fly
* No hardcoded analytics — every KPI and chart is backend-computed

---

## 🧠 What This Project Demonstrates

* Exploratory data analysis (EDA) design without predictive modeling
* Data profiling and schema inference on raw logs
* Missing-value and data-quality assessment
* Outlier and anomaly-pattern detection
* Node.js / Express.js backend API development
* Frontend-backend integration for live analytics
* Reproducible, security-domain data workflow design
* Interactive dashboard UI/UX with animation and visualization

---

## 🛠️ Tech Stack

| Layer                | Tools Used                     |
| --------------------- | ------------------------------ |
| Backend               | Node.js, Express.js            |
| Frontend              | HTML, CSS, JavaScript          |
| Visualization         | JavaScript Charting Library    |
| File Handling         | CSV upload & parsing (backend) |
| Data Format           | CSV                            |
| Deployment Support     | Node-based hosting (Render/Railway) |

---

## 📁 Project Structure

```bash
NetInsight/
│
├── Backend/
│   ├── server.js
│   ├── routes/
│   │   ├── uploadRoutes.js
│   │   └── analyticsRoutes.js
│   ├── utils/
│   │   ├── profileSchema.js
│   │   ├── missingValueAnalysis.js
│   │   ├── outlierDetection.js
│   │   └── segmentation.js
│   ├── data/
│   │   └── sample_network_logs.csv
│   └── package.json
│
├── Frontend/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── dashboard.js
│
├── package.json
└── README.md
```

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[Raw Network Log CSV] --> B[Express.js Upload API]
    B --> C[Schema & Data-Quality Profiling]
    C --> D[Outlier & Trend Analysis]
    D --> E[Segmentation Engine]
    E --> F[Analytics API Layer]
    F --> G[Interactive Frontend Dashboard]
    G --> H[KPI Cards]
    G --> I[Charts & Trends]
    G --> J[Data Quality Report]
```

---

## 📊 Dataset Description

NetInsight is designed to work with any structured network log dataset containing fields typically found in traffic/intrusion logs, such as:

| Field Type          | Examples                                      |
| -------------------- | ---------------------------------------------- |
| Identifiers          | Source IP, Destination IP, Session ID          |
| Protocol Info        | Protocol type, Port number                     |
| Traffic Metrics      | Packet count, byte count, duration              |
| Time                  | Timestamp of connection/session                |
| Flags                | Connection status, alert/intrusion flag         |

The dashboard profiles whatever schema is present in the uploaded CSV rather than assuming a fixed dataset structure.

---

## 🧹 Data Profiling & EDA Pipeline

The core EDA logic lives in the backend `utils/` modules and covers:

### Profiling Steps
* Schema detection (column names, inferred types)
* Missing-value detection and counts per column
* Duplicate record detection
* Outlier detection using statistical thresholds (e.g. IQR / z-score)
* Trend analysis over time (traffic volume, connection frequency)
* Segmentation by protocol, IP range, or other categorical fields
* Documented data limitations (e.g. sparse fields, skewed distributions)

**Note:** This project intentionally does **not** train or serve any predictive/ML model. The goal is a transparent, human-readable understanding of the data — not automated classification of threats.

---

## 🔌 API Reference

| Endpoint                  | Method | Description                                          |
| -------------------------- | ------ | ----------------------------------------------------- |
| `/`                         | GET    | Serves the dashboard frontend                         |
| `/api/upload`               | POST   | Uploads a network log CSV for processing               |
| `/api/schema`                | GET    | Returns detected schema and column types                |
| `/api/quality`               | GET    | Returns missing-value and duplicate-record report       |
| `/api/outliers`              | GET    | Returns detected outliers per numeric column            |
| `/api/trends`                | GET    | Returns time-based traffic trend data                   |
| `/api/segments`              | GET    | Returns segmented data (by protocol, IP, etc.)           |
| `/api/summary`               | GET    | Returns overall dashboard KPI values                     |

---

## ▶️ How to Run Locally

### 1. Clone the Repository
```bash
git clone https://github.com/<your-username>/NetInsight.git
cd NetInsight
```

### 2. Install Backend Dependencies
```bash
cd Backend
npm install
```

### 3. Start the Server
```bash
node server.js
```

### 4. Open in Browser
```bash
http://localhost:3000
```

---

## 🚀 Deployment

NetInsight can be deployed on any Node.js-friendly platform such as Render, Railway, or Vercel (with a Node backend).

```bash
# Example start command
node Backend/server.js
```

---

## 📈 Dashboard Workflow

When the dashboard loads:

1. The user uploads a network log CSV via the Dataset Upload section.
2. The backend parses and profiles the schema.
3. Missing-value and duplicate-record analysis runs automatically.
4. Outliers and traffic trends are computed and returned via API.
5. The frontend renders KPI cards, charts, and segmentation views using live backend data.
6. Analysts explore the data interactively — filtering by protocol, IP, or time range — without any predictive scoring involved.

---

## 📌 Key Insights Generated

This project helps analysts understand:

* What the schema and data types of the network logs actually look like
* Where missing or invalid data exists in the dataset
* Which fields contain statistical outliers
* How traffic volume trends over time
* How traffic segments by protocol, IP, or region
* What limitations exist in the dataset before any further analysis or modeling

---

## 💡 Business / Security Impact

NetInsight can help SOC and network analytics teams:

* Build trust in their data before applying any detection model
* Quickly spot data quality issues that could bias analysis
* Identify unusual traffic patterns and outliers early
* Understand traffic segmentation across protocols and IP ranges
* Create a reproducible, documented profiling workflow across datasets
* Make faster, better-informed triage decisions

---

## 🔮 Future Improvements

Planned improvements:

* Add support for streaming/live log ingestion
* Add anomaly scoring as an optional (non-predictive) heuristic layer
* Add downloadable data-quality and profiling reports
* Add authentication for analyst access
* Add database support (PostgreSQL / MongoDB) for historical log storage
* Add Docker support
* Add automated API testing
* Deploy a public live demo

---

## ⚠️ Responsible Use Note

This project is created for educational and portfolio purposes. It is an **EDA-only tool** and does not perform predictive threat detection or classification. In real SOC environments, network security analytics systems must follow strict privacy, security, validation, and compliance standards before being used operationally.

---

## 👨‍💻 Author

**Pratyaksh Srivastava**
B.Tech CSE — AI/ML
Aspiring AI/ML Engineer

GitHub: [Prishu-04](https://github.com/Prishu-04)

---

## ⭐ Why This Project Stands Out

NetInsight goes beyond a simple chart dashboard. It combines:

* Security-domain data understanding
* Rigorous EDA without relying on predictive shortcuts
* Node.js/Express.js backend engineering
* Interactive, animated frontend design
* Reproducible, documented data-profiling workflow
* API-based full-stack architecture

It demonstrates the ability to build a transparent, analyst-first data workflow — the kind of foundational tool SOC teams need before any detection model is ever trained.
