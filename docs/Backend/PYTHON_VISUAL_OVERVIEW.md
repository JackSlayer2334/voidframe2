# 🗺️ Python Backend Visual Overview

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND (Next.js)                      │
│                    React Components + UI                         │
│  Portal.tsx → PortalDashboard → Evaluation Results             │
└────────────────────────┬────────────────────────────────────────┘
                         │
              HTTP POST /upload_dpr
                         │
┌─────────────────────────▼────────────────────────────────────────┐
│              FastAPI Server (port 8000)                          │
│                      app.py                                      │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ @app.post("/upload_dpr")                               │   │
│  │ async def upload_dpr(file: UploadFile):                 │   │
│  │   1. Save PDF to uploads/                              │   │
│  │   2. Extract text → docs = load_dpr_pdf()              │   │
│  │   3. Build FAISS → store.build_from_documents()        │   │
│  │   4. Run evaluation → result = dpr_eval.evaluate()     │   │
│  │   5. Return complete result                             │   │
│  └──────────────────────────────────────────────────────────┘   │
└──────┬───────┬──────────┬──────────┬──────────┬────────────────┘
       │       │          │          │          │
       ▼       ▼          ▼          ▼          ▼
    ┌───┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌───────────┐
    │PDF│ │FAISS   │ │LLM     │ │GIS API │ │Web Search │
    │   │ │Vector  │ │(ChatG) │ │        │ │(Serper)   │
    │   │ │Store   │ │        │ │        │ │           │
    └─┬─┘ └────────┘ └────────┘ └────────┘ └───────────┘
      │
      ▼
   ┌─────────────────────────────────────┐
   │ CORE EVALUATION ENGINE              │
   │ evaluation.py (DPRAssistant)        │
   │                                     │
   │ Pipeline:                           │
   │ 1. Extract metadata                 │
   │ 2. Run 5 agents                     │
   │ 3. Compliance check                 │
   │ 4. BoQ analysis                     │
   │ 5. GIS analysis                     │
   │ 6. Risk simulation                  │
   │ 7. PDF annotation                   │
   │ 8. Compile results                  │
   └─────────────────────────────────────┘
      │
      ├──────────────────────────┐
      │                          │
      ▼                          ▼
   ┌────────────────┐  ┌────────────────────┐
   │ 5 LLM Agents   │  │ Analysis Modules   │
   │ (agents.py)    │  │                    │
   │                │  │ • vectorstore.py   │
   │ • Engineer     │  │ • gis_engine.py    │
   │ • Finance      │  │ • boq_parser.py    │
   │ • Risk         │  │ • compliance.py    │
   │ • Policy       │  │ • risk_simulator   │
   │ • Reviewer     │  │ • pdf_annotator    │
   └────────────────┘  └────────────────────┘
      │
      └──────────────────┬─────────────────┘
                         │
                         ▼
            ┌────────────────────────────┐
            │ Complete Evaluation Object │
            │                            │
            │ {                          │
            │   report: "...",           │
            │   issues: [...],           │
            │   highlighted_pdf: "url",  │
            │   gis_analysis: {...},     │
            │   risk_summary: {...},     │
            │   compliance_score: X      │
            │ }                          │
            └────────────┬───────────────┘
                         │
             ┌───────────┴───────────┐
             │                       │
             ▼                       ▼
    ┌─────────────────────┐  ┌─────────────────┐
    │ JSON History File   │  │ API Response    │
    │                     │  │                 │
    │ evaluations/        │  │ HTTP 200 OK     │
    │ history/            │  │ Content-Type:   │
    │ project_<ts>.json   │  │ application/json│
    │                     │  │                 │
    │ Stores full         │  │ Sent to frontend│
    │ evaluation for      │  │                 │
    │ audit trail         │  │                 │
    └─────────────────────┘  └────────┬────────┘
                                      │
                                HTTP Response
                                      │
                         ┌────────────▼──────────┐
                         │  Frontend Receives    │
                         │  & Displays:          │
                         │                       │
                         │ • AI Report           │
                         │ • Issue List          │
                         │ • Download PDF        │
                         │ • GIS Map             │
                         │ • Risk Charts         │
                         │ • Compliance Score    │
                         └───────────────────────┘
```

---

## Data Flow Diagram

```
┌─────────────────┐
│   DPR PDF File  │
└────────┬────────┘
         │
         ▼
    ┌─────────────────────────┐
    │ dpr_loader.py           │
    │ PyPDFLoader             │
    │ Extract text per page   │
    └────────────┬────────────┘
                 │
         ▼────────────────────┐
    ┌────────────────────────▼──┐
    │ Document objects          │
    │ [                          │
    │   {page_content: "...",    │
    │    metadata: {...}},       │
    │   {page_content: "...",    │
    │    metadata: {...}},       │
    │   ...                      │
    │ ]                          │
    └────────────┬───────────────┘
                 │
                 ▼
    ┌──────────────────────────────────┐
    │ vectorstore.py                   │
    │ • SentenceTransformer            │
    │ • Encode: text → 384-dim vectors │
    └────────────┬─────────────────────┘
                 │
         ▼───────────────────┐
    ┌────────────────────────▼──┐
    │ Embedding Vectors        │
    │ Shape: (n_docs, 384)     │
    │ [                         │
    │   [0.12, -0.45, ...],    │
    │   [0.34, 0.11, ...],     │
    │   ...                     │
    │ ]                         │
    └────────────┬──────────────┘
                 │
                 ▼
    ┌──────────────────────────────┐
    │ FAISS                        │
    │ IndexFlatL2(dim=384)         │
    │ • Stores vectors             │
    │ • Enables fast search        │
    └────────────┬─────────────────┘
                 │
    ┌────────────┴──────────────┐
    │                           │
    ▼                           ▼
 ┌────────────┐          ┌──────────────┐
 │ Persist to │          │ In-Memory    │
 │ Disk       │          │ Search Ready │
 │ faiss.     │          │ for Queries  │
 │ index      │          │              │
 └────────────┘          └──────┬───────┘
                                │
                                ▼
                    ┌────────────────────────┐
                    │ User Query             │
                    │ "What is project cost?"│
                    └────────────┬───────────┘
                                 │
                                 ▼
                    ┌────────────────────────┐
                    │ search.py              │
                    │ RAGSearch              │
                    │ 1. Encode query        │
                    │ 2. FAISS search (k=5)  │
                    │ 3. Get relevant docs   │
                    │ 4. Web search          │
                    │ 5. LLM synthesis       │
                    └────────────┬───────────┘
                                 │
        ┌────────────────────────┼────────────────────────┐
        │                        │                        │
        ▼                        ▼                        ▼
   ┌──────────────┐      ┌──────────────┐      ┌────────────────┐
   │ Top-5 Docs   │      │ Web Results  │      │ LLM Synthesis  │
   │ from FAISS   │      │ from Serper  │      │ from ChatGroq  │
   │              │      │              │      │                │
   │ • Doc1       │      │ • Web1       │      │ Combines all   │
   │ • Doc2       │      │ • Web2       │      │ sources into   │
   │ • Doc3       │      │ • Web3       │      │ coherent answer│
   │ • Doc4       │      │              │      │                │
   │ • Doc5       │      │              │      │ [DPR] Based on │
   └──────────────┘      └──────────────┘      │ DPR, the cost  │
                                               │ is ₹50L
                                               │
                                               │ [Web] Current  │
                                               │ market rates   │
                                               │ are X
                                               │ ...
                                               └────────────────┘
```

---

## Evaluation Pipeline Flow

```
         ┌──────────────────┐
         │ DPR Text Input   │
         └────────┬─────────┘
                  │
        ┌─────────▼──────────┐
        │ Extract Metadata   │
        │ • Project name     │
        │ • Location         │
        └────────┬───────────┘
                 │
        ┌────────▼────────────────────────────────┐
        │ 5 LLM Agents (Parallel)                 │
        ├────────────────────────────────────────┤
        │ 1. engineer_agent()                    │
        │    → Technical score, concerns,        │
        │      mitigations                       │
        │                                        │
        │ 2. finance_agent()                     │
        │    → Cost score, BoQ analysis,         │
        │      anomalies                         │
        │                                        │
        │ 3. risk_agent()                        │
        │    → Risk score, contingency,          │
        │      Monte Carlo result                │
        │                                        │
        │ 4. policy_agent()                      │
        │    → Policy score, compliance          │
        │      gaps, alignment                   │
        │                                        │
        │ 5. reviewer_agent()                    │
        │    → Final score, recommendation,      │
        │      synthesized conclusion            │
        └─────────┬──────────────────────────────┘
                  │
        ┌─────────▼──────────────────┐
        │ Compliance Checker         │
        │ 20-point guideline matrix  │
        │ → Compliance score (0-10)  │
        └────────┬───────────────────┘
                 │
        ┌────────▼──────────────┐
        │ BoQ Parser            │
        │ • Extract items       │
        │ • Parse rates         │
        │ • Compute summary     │
        │ • Detect anomalies    │
        └────────┬──────────────┘
                 │
        ┌────────▼──────────────────────┐
        │ GIS Engine                    │
        │ • Geocode location            │
        │ • Elevation analysis          │
        │ • Landslide risk              │
        │ • Flood assessment            │
        │ • Climate profile             │
        │ → Terrain classification      │
        └────────┬───────────────────────┘
                 │
        ┌────────▼──────────────────────┐
        │ Risk Simulator                │
        │ run_monte_carlo(...)          │
        │ • 5000 simulations            │
        │ • Lognormal distribution      │
        │ → P10, P50, P90 percentiles   │
        │ → Overrun probabilities       │
        └────────┬───────────────────────┘
                 │
        ┌────────▼──────────────────────┐
        │ Issue Detection               │
        │ • Scan each page              │
        │ • LLM identifies issues       │
        │ • Normalize issue objects     │
        │ → Issues list with severity   │
        └────────┬───────────────────────┘
                 │
        ┌────────▼──────────────────────┐
        │ PDF Annotator                 │
        │ • Highlight issues (color)    │
        │ • Add comments                │
        │ • Generate summary page       │
        │ • Save annotated PDF          │
        └────────┬───────────────────────┘
                 │
        ┌────────▼──────────────────────┐
        │ Compile Results               │
        │ Complete evaluation object    │
        │ {                             │
        │   report: "...",              │
        │   issues: [...],              │
        │   highlighted_pdf: "url",     │
        │   gis_analysis: {...},        │
        │   risk_summary: {...},        │
        │   compliance_matrix: {...},   │
        │   boq_summary: {...}          │
        │ }                             │
        └────────┬───────────────────────┘
                 │
        ┌────────▼──────────────────────┐
        │ Save to History               │
        │ evaluations/history/          │
        │ project_<timestamp>.json      │
        └────────┬───────────────────────┘
                 │
        ┌────────▼──────────────────────┐
        │ Return to API                 │
        │ HTTP 200 OK + JSON            │
        └─────────┬──────────────────────┘
                  │
                  ▼
        Frontend displays results
```

---

## Module Interaction Map

```
┌─────────────────────────────────────────────────────────────────┐
│                           app.py                                │
│                    FastAPI Entry Point                         │
└──────────┬──────────────────────────────────────────────────────┘
           │
      ┌────┴────┬───────────┬────────────┬──────────┬─────────────┐
      │          │           │            │          │             │
      ▼          ▼           ▼            ▼          ▼             ▼
  ┌────────┐ ┌────────┐ ┌────────┐ ┌───────────┐ ┌──────────┐ ┌──────────┐
  │dpr_    │ │vector- │ │search  │ │evaluation │ │web_      │ │health   │
  │loader  │ │store   │ │(RAG)   │ │(master)   │ │search    │ │endpoint │
  └────────┘ └────────┘ └────────┘ └───┬───────┘ └──────────┘ └──────────┘
                                        │
              ┌─────────────────────────┼─────────────────────────┐
              │                         │                         │
              ▼                         ▼                         ▼
         ┌────────────┐          ┌─────────────┐          ┌──────────────┐
         │agents.py   │          │boq_parser   │          │compliance.py │
         │ (5 agents) │          │.py          │          │(20 points)   │
         └────────────┘          └─────────────┘          └──────────────┘
              │                         │                         │
              ▼                         ▼                         ▼
         web_search()            web_search()              web_search()
              │                         │                         │
              ▼                         ▼                         ▼
         ChatGroq                 (parsing only)            ChatGroq
              │
              ├──────────────┬─────────────┬────────────┐
              ▼              ▼             ▼            ▼
         ┌────────┐     ┌────────┐   ┌────────┐  ┌────────┐
         │gis_    │     │risk_   │   │pdf_    │  │benchm- │
         │engine  │     │simul-  │   │annotat │  │arks.py │
         │.py     │     │ator.py │   │or.py   │  │        │
         └────┬───┘     └───┬────┘   └───┬────┘  └───┬────┘
              │             │            │           │
              ▼             ▼            ▼           ▼
         OSM API        NumPy       PyMuPDF      web_search()
         Elevation      SciPy       (fitz)
         Overpass

Results flow back to evaluation.py → app.py → Frontend
```

---

## Agent Communication Pattern

```
┌────────────────────────────────────────────────────────────────────┐
│                     MultiAgentSystem                              │
│                     (agents.py)                                   │
│                                                                    │
│  ┌─────────────────────────────────────────────────────────────┐  │
│  │ Input: DPR Text (trimmed to 1400 chars)                    │  │
│  └─────────────┬───────────────────────────────────────────────┘  │
│                │                                                   │
│    ┌───────────┴────────────────────────────────────────────────┐  │
│    │                                                            │  │
│    ▼                                                            ▼  │
│ ┌─────────────────────────┐                    ┌──────────────────┐
│ │ Engineer Agent          │                    │ Finance Agent    │
│ │                         │                    │                  │
│ │ Prompt:                 │                    │ Prompt:          │
│ │ • DPR context           │                    │ • DPR context    │
│ │ • MDONER guidelines     │                    │ • BoQ norms      │
│ │ • (if strong) Web refs  │                    │ • Cost benchmarks│
│ │                         │                    │ • (if strong)    │
│ │ ChatGroq invoke         │                    │  Web search      │
│ │       │                 │                    │       │          │
│ │       ▼                 │                    │       ▼          │
│ │ Output Score 1-10       │                    │ Output Score 1-10│
│ │ + Concerns              │                    │ + Cost findings  │
│ │ + Recommendations       │                    │ + Anomalies      │
│ └──────────┬──────────────┘                    └────────┬─────────┘
│            │                                           │
│            │    ┌──────────────────────────────────────┤
│            │    │                                      │
│            ▼    ▼                                      ▼
│  ┌──────────────────────────┐          ┌──────────────────────────┐
│  │ Risk Agent               │          │ Policy Agent             │
│  │                          │          │                          │
│  │ Prompt:                  │          │ Prompt:                  │
│  │ • DPR context            │          │ • DPR context            │
│  │ • Monte Carlo results    │          │ • 20 guidelines          │
│  │ • Risk thresholds        │          │ • Compliance checklist   │
│  │                          │          │ • (if strong) Web        │
│  │ ChatGroq invoke          │          │                          │
│  │       │                  │          │ ChatGroq invoke          │
│  │       ▼                  │          │       │                  │
│  │ Output Score 1-10        │          │       ▼                  │
│  │ + Risk assessment        │          │ Output Score 1-10        │
│  │ + Contingency analysis   │          │ + Compliance matrix      │
│  └────────┬─────────────────┘          └────────┬─────────────────┘
│           │                                    │
│           └────────────────────┬───────────────┘
│                                │
│                    ┌───────────▼───────────┐
│                    │ Reviewer Agent        │
│                    │                       │
│                    │ Takes 4 inputs:       │
│                    │ • engineer_out        │
│                    │ • finance_out         │
│                    │ • risk_out            │
│                    │ • policy_out          │
│                    │                       │
│                    │ Prompt:               │
│                    │ • All 4 outputs       │
│                    │ • Synthesis template  │
│                    │ • Final recommendation│
│                    │                       │
│                    │ ChatGroq invoke       │
│                    │       │               │
│                    │       ▼               │
│                    │ Output: Final Report  │
│                    │ • Consolidated text   │
│                    │ • Overall score       │
│                    │ • Recommendation      │
│                    │ • Key conflicts/notes │
│                    └───────────┬───────────┘
│                                │
│  ┌─────────────────────────────▼──────────────────────────────┐
│  │ Output: Complete evaluation object with all findings       │
│  └──────────────────────────────────────────────────────────────┘
└────────────────────────────────────────────────────────────────────┘
```

---

## Issue Lifecycle

```
┌──────────────────────┐
│ Detected by LLM      │
│ (Raw issue object)   │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────────────────────┐
│ Normalize (evaluation.py)            │
│ _safe_issue() function               │
│                                      │
│ Ensures all required fields:         │
│ ✓ snippet - text excerpt             │
│ ✓ severity - high/medium/low         │
│ ✓ note - description                 │
│ ✓ meta - structured metadata         │
│ ✓ page - page number                 │
│ ✓ issue_type - category              │
└──────────┬───────────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│ Store in Issues List                 │
│ {                                    │
│   "snippet": "Slope 42°",            │
│   "severity": "high",                │
│   "note": "Exceeds limit",           │
│   "page": 3,                         │
│   "meta": {...},                     │
│   "issue_type": "technical"          │
│ }                                    │
└──────────┬───────────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│ PDF Annotation (pdf_annotator.py)    │
│                                      │
│ 1. Open original PDF                 │
│ 2. For each issue:                   │
│    ├─ Search for snippet text        │
│    ├─ Get text rectangles            │
│    ├─ Add highlight annotation       │
│    ├─ Color by severity              │
│    └─ Attach comment                 │
│ 3. Add summary page                  │
│ 4. Save to /annotated/               │
└──────────┬───────────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│ Visual PDF Output                    │
│                                      │
│ [RED HIGHLIGHT] Slope 42°            │
│ [Comment] HIGH: Exceeds safe limits  │
│                                      │
│ Page 3 badge: 🔴 5 issues            │
│                                      │
│ Summary Page:                        │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━      │
│ Total: 25 issues                     │
│ 🔴 High: 8                           │
│ 🟠 Medium: 12                        │
│ 🔵 Low: 5                            │
└──────────┬───────────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│ Return to Frontend                   │
│                                      │
│ issues: [{...}, {...}, ...]          │
│ highlighted_pdf: "http://..."        │
│                                      │
│ Frontend displays:                   │
│ - Issue list with severity badges    │
│ - Download button for annotated PDF  │
└──────────────────────────────────────┘
```

---

## Memory & Performance Profile

```
TIMELINE (Sequential):

Start
  │
  ├─ 0-2s:   Save PDF + Load text
  ├─ 2-10s:  Build FAISS embeddings
  ├─ 10-20s: Engineer + Finance agents (parallel)
  ├─ 20-30s: Risk + Policy agents (parallel)
  ├─ 30-35s: Reviewer agent (synthesis)
  ├─ 35-50s: GIS engine analysis
  ├─ 50-55s: Risk simulation (5000 runs)
  ├─ 55-65s: PDF annotation
  └─ 65-75s: Compilation + response

  Total: ~40-80 seconds per DPR


MEMORY USAGE (Concurrent):

Start
  │
  ├─ PDF Loading: +50-100 MB
  ├─ FAISS Index: +150-200 MB
  ├─ Agents Running: +300-500 MB
  ├─ GIS Analysis: +100-200 MB
  ├─ PDF Generation: +100-150 MB
  │
  └─ Peak: 1-2 GB (for 50-page PDF)

  (Drops to 0-100 MB after response sent)


RESOURCE DISTRIBUTION:

Total Time 75s
├─ Agents (40s) = 53%
├─ GIS + Risk (20s) = 27%
├─ PDF + FAISS (15s) = 20%
└─ Overhead (0s) = 0%

Total Memory 2GB
├─ FAISS (300 MB) = 15%
├─ LLM Context (500 MB) = 25%
├─ PDF Processing (200 MB) = 10%
├─ GIS Calculations (200 MB) = 10%
├─ Agents (600 MB) = 30%
└─ Free/OS (200 MB) = 10%
```

---

## Integration Touch Points

```
┌──────────────────────────────────────────────────────────────────┐
│                     PYTHON BACKEND                              │
│                   (What You're Learning)                         │
└────────┬─────────────────────────────────────────────────────────┘
         │
         ├─────────────────────────────────────┬──────────────────────┐
         │                                     │                      │
         ▼                                     ▼                      ▼
    ┌─────────────────────┐          ┌─────────────────┐      ┌──────────────┐
    │ Node.js Backend     │          │ Frontend React  │      │ Databases    │
    │ (Express on 3001)   │          │ (Next.js 3000)  │      │ (MongoDB)    │
    │                     │          │                 │      │              │
    │ • Upload endpoint   │◄────────►│ • Portal page   │      │ • DPR docs   │
    │ • Store in MongoDB  │          │ • Upload form   │      │ • Results    │
    │ • Serve files       │          │ • View results  │      │ • Users      │
    │ • Auth checks       │          │ • Download PDF  │      │              │
    └─────────────────────┘          └─────────────────┘      └──────────────┘
         ▲
         │
         └──────────────────┐
                            │
                    HTTP POST /api/dpr/upload
                   (with evaluation results)
```

---

This visual overview should help you understand the complete architecture at a glance! 🎯
