# 🐍 Python FastAPI Backend - Complete Function Breakdown

**Location:** `/backend/evaluations/`  
**Server:** FastAPI running on `port 8000`  
**Framework:** FastAPI + LangChain + FAISS + Groq LLM

---

## 📌 **Core Files & Their Functions**

### 1. **app.py** - Main FastAPI Application Entry Point

**Purpose:** Central FastAPI server that orchestrates all AI evaluation workflows

**Key Functions:**

- **`/upload_dpr` (POST)** - Main evaluation endpoint
  - Accepts PDF file upload
  - Saves PDF to `uploads/` directory
  - Extracts text via `load_dpr_pdf()`
  - Builds FAISS vector store for semantic search
  - Runs full AI evaluation pipeline via `DPRAssistant.evaluate()`
  - Returns: AI report, identified issues, annotated PDF link
- **`/ask` (POST)** - RAG Query endpoint
  - Accepts user query
  - Searches FAISS vector store (DPR content)
  - Validates with web search
  - Returns: LLM-synthesized answer with sources marked [DPR], [Web], or [Both]
- **`/evaluate_dpr` (POST)** - Re-evaluate without re-upload
  - Loads saved FAISS index
  - Runs evaluation again without processing new PDF
- **`/search_web` (GET)** - Web search integration
  - Query parameter: `q`
  - Uses DuckDuckGo API wrapper
  - Returns: Web search results with titles, snippets, links
- **`/health` (GET)** - Server health check
  - Returns: `{"status": "running"}`
- **`/gis_images` & `/risk_images` (GET)** - List generated visualizations
  - Returns list of GIS/Risk output images

**Configuration:**

- CORS enabled for all origins
- Static file mounts:
  - `/uploads` → PDF files
  - `/annotated` → Highlighted PDFs
  - `/gis_outputs` → GIS analysis images
  - `/risk_output` → Risk simulation images

---

### 2. **agents.py** - Multi-Agent AI Evaluation System

**Purpose:** Orchestrates 5 specialized LLM agents that evaluate different aspects of a DPR

**Key Class:** `MultiAgentSystem`

**Constructor:**

```python
MultiAgentSystem(strong_mode=False, model="llama-3.1-8b-instant", max_tokens=900)
```

- `strong_mode=True` → Deep analysis with web validation + numeric output
- `strong_mode=False` → Lighter, faster evaluation

**5 Agent Methods:**

#### **1. `engineer_agent(dpr_context: str) -> str`**

**Evaluates:** Technical/structural feasibility

- Analyzes slope stability, drainage, hydrology
- Identifies structural concerns
- Checks against MDONER/DoR/NEC standards (if strong_mode)
- **Output:**
  - Top 5 technical concerns (with numeric details if possible)
  - 3 mitigation suggestions with estimated impact %
  - Technical Score (1–10)
  - Confidence level
  - 5 key numeric metrics

#### **2. `finance_agent(dpr_context: str) -> str`**

**Evaluates:** Cost & financial feasibility

- Analyzes BoQ (Bill of Quantities)
- Checks cost concentration & overpricing risks
- Compares rates against standard government norms
- **Output:**
  - Total project cost analysis
  - Cost per unit metrics
  - Abnormal pricing flags
  - Financial Score (1–10)
  - Risk assessment for budget overruns

#### **3. `risk_agent(dpr_context: str, monte_carlo_summary: dict) -> str`**

**Evaluates:** Project risks & contingencies

- Assesses terrain, weather, construction risks
- Evaluates contingency buffer adequacy
- Incorporates Monte Carlo simulation results (if provided)
- **Output:**
  - Major risk categories identified
  - Risk severity ratings (High/Medium/Low)
  - Contingency assessment
  - Risk Score (1–10)
  - Probability/Impact analysis

#### **4. `policy_agent(dpr_context: str) -> str`**

**Evaluates:** Policy compliance & institutional readiness

- Checks alignment with MDONER/DoR/NEC objectives
- Verifies implementation mechanism clarity
- Assesses O&M (Operations & Maintenance) arrangements
- **Output:**
  - Compliance against 20 institutional guidelines
  - Policy Score (1–10)
  - Regulatory alignment assessment
  - Institutional capacity evaluation

#### **5. `reviewer_agent(engineer_out, finance_out, risk_out, policy_out) -> str`**

**Purpose:** Synthesizes all 4 agents into unified final report

- Weighs scores and concerns
- Identifies conflicting conclusions
- Generates executive summary
- Provides overall project feasibility recommendation
- **Output:**
  - Consolidated final report (500-800 words)
  - Overall score (1–10)
  - Key recommendations
  - Final verdict (Approve/Conditional/Reject with reasoning)

---

### 3. **vectorstore.py** - FAISS Vector Store Management

**Purpose:** Manages embeddings and semantic search over DPR documents

**Key Class:** `FaissVectorStore`

**Main Methods:**

- **`__init__(persist_dir, model_name="all-MiniLM-L6-v2")`**
  - Initializes FAISS index
  - Uses Sentence Transformers for embeddings
  - Creates persistent storage directory
- **`build_from_documents(docs: List[Document])`**
  - Converts LangChain documents to embeddings
  - Builds FAISS IndexFlatL2 (L2 distance)
  - Stores metadata (text content) for retrieval
- **`save()`**
  - Persists FAISS index to disk: `faiss.index`
  - Saves metadata pickle: `metadata.pkl`
  - Enables later reloading without re-embedding
- **`safe_load()`**
  - Loads existing FAISS index from disk
  - Returns True if successful, False otherwise
  - Gracefully handles missing index
- **`query(query_text: str, top_k=5)`**
  - Embeds user query
  - Searches FAISS for k nearest neighbors
  - Returns: List of matched document chunks with distances

**Key Feature:** Enables semantic search (not just keyword matching) over entire DPR

---

### 4. **search.py** - RAG (Retrieval Augmented Generation) Search

**Purpose:** Combines vector search with LLM for intelligent Q&A over DPRs

**Key Class:** `RAGSearch`

**Main Method:**

- **`search_and_summarize(query: str, top_k: int = 5) -> str`**
  1. Searches FAISS for top-k relevant DPR passages
  2. Performs web search for validation context
  3. Constructs LLM prompt combining:
     - DPR context (primary source)
     - Web validation (secondary source)
     - User query
  4. LLM generates answer with source attribution
  5. Returns: Structured answer marked [DPR], [Web], or [Both]

**Key Feature:** Prevents hallucination by grounding LLM in actual DPR content + web validation

---

### 5. **dpr_loader.py** - PDF Text Extraction

**Purpose:** Loads PDF files and converts to searchable text documents

**Key Function:**

- **`load_dpr_pdf(path: str) -> List[Document]`**
  - Uses PyPDFLoader from LangChain
  - Extracts text from each PDF page
  - Returns list of Document objects with:
    - `page_content` → extracted text
    - `metadata` → page number, source file
  - Gracefully returns empty list on failure


**Used by:** app.py (for initial PDF processing) and vectorstore.py (for embedding)

---

### 6. **evaluation.py** - Main DPR Evaluation Orchestrator

**Purpose:** Coordinates all analysis modules into a complete evaluation workflow

**Key Class:** `DPRAssistant`

**Main Method:**

- **`evaluate(dpr_text: str) -> Dict`**

  1. **Phase 1: Extract Project Metadata**

     - Project name, location from DPR text

  2. **Phase 2: Multi-Agent Analysis**

     - Runs all 5 agents (engineer, finance, risk, policy, reviewer)
     - Each produces specialized assessment

  3. **Phase 3: Compliance Check**

     - Runs `ComplianceChecker.check()` against 20 guidelines
     - Produces compliance matrix (Met/Partially Met/Not Observed)

  4. **Phase 4: BoQ Analysis**

     - Extracts Bill of Quantities from DPR
     - Computes cost concentration, missing data
     - Flags anomalies

  5. **Phase 5: GIS Analysis** (if location found)

     - Geocodes project location
     - Analyzes terrain: slopes, elevation, landslide risk
     - Computes flood & hydrology risk
     - Generates GIS visualizations

  6. **Phase 6: Risk Simulation**

     - Runs Monte Carlo: 5000 simulations
     - Computes P10, P50, P90 cost/duration overruns
     - Produces risk percentile analysis

  7. **Phase 7: PDF Annotation**

     - Highlights identified issues in original PDF
     - Adds severity-coded colors (Red/Orange/Blue)
     - Includes issue summary pages

  8. **Return: Complete Evaluation Object**
     ```python
     {
       "report": "<full AI evaluation text>",
       "issues": [{"snippet": "...", "severity": "high", "note": "..."}],
       "highlighted_pdf": "<path to annotated PDF>",
       "gis_analysis": "<geospatial findings>",
       "risk_summary": "<Monte Carlo results>",
       "compliance_matrix": "<20-point compliance check>",
       "boq_summary": "<cost analysis>"
     }
     ```

**Other Methods:**

- **`detect_page_issues(page_text: str, page_num: int)`**
  - LLM scans individual PDF page
  - Identifies issues (NOT grammar/language, only technical/financial/engineering)
  - Returns structured issue objects
- **`_safe_issue(issue: dict)`**
  - Normalizes issue objects for PDF annotator
  - Ensures all required fields present
  - Prevents crashes during highlighting

---

### 7. **pdf_annotator.py** - PDF Highlighting & Annotation

**Purpose:** Creates visually annotated PDFs with AI-detected issues highlighted

**Key Functions:**

- **`annotate_pdf(input_path: str, issues: List, project_title: str) -> str`**

  - Main function that orchestrates annotation
  - Adds header banner with project info
  - Highlights issues on relevant pages with color-coded severity:
    - 🔴 **HIGH** → Red (0.90, 0.10, 0.10)
    - 🟠 **MEDIUM** → Orange (0.98, 0.58, 0.08)
    - 🔵 **LOW** → Blue (0.10, 0.45, 0.85)
  - Adds summary statistics page
  - Returns: Path to annotated PDF in `annotated/` directory

- **`highlight_issue_on_page(page, snippet, severity, comment_text)`**

  - Searches for text snippet in PDF page
  - Creates highlight annotation
  - Attaches AI-generated comment
  - Color-codes by severity

- **`add_header_banner(page, project_title)`**

  - Adds professional header with project name
  - Includes timestamp and report type

- **`add_legend_and_summary(page, total_issues, per_severity)`**

  - Creates summary page with:
    - Total issue count
    - Breakdown by severity
    - Issue statistics charts

- **`compute_issue_stats(issues)`**
  - Aggregates issues by severity
  - Groups issues by page number
  - Returns: Total count, severity distribution, per-page counts

---

### 8. **gis_engine.py** - Geospatial Analysis Engine

**Purpose:** Analyzes terrain, elevation, slope, flood risk, and infrastructure for project locations

**Key Functions:**

- **`geocode_location(location: str) -> (lat, lon)`**

  - Uses OpenStreetMap Nominatim API
  - Converts location name (e.g., "Nagaland") to coordinates
  - Caches results for performance

- **`get_elevation(lat, lon) -> float`**

  - Queries Open-Meteo API
  - Returns elevation in meters

- **`get_dem_grid(lat, lon, steps=15, delta_deg=0.002) -> ndarray`**

  - Fetches 15×15 grid of elevation points
  - Creates Digital Elevation Model (DEM)
  - Returns 2D numpy array of elevations

- **`estimate_cut_fill(dem) -> dict`**

  - Computes terrain roughness index
  - Estimates cut-fill volume for construction
  - Returns:
    - Mean elevation
    - Max/min elevation
    - Roughness (std deviation)
    - Estimated cut-fill volume (m³/km)

- **`compute_landslide_risk(dem) -> dict`**

  - Analyzes slope angles from DEM
  - Computes landslide susceptibility index
  - Returns: Risk classification (Low/Medium/High)

- **`hydrology_flow_analysis(dem) -> dict`**

  - Computes water flow direction from slopes
  - Estimates runoff concentration areas
  - Returns: Flow risk metrics

- **`estimate_flood_risk(dem, osm) -> dict`**

  - Analyzes low-lying areas
  - Checks OpenStreetMap for rivers/streams nearby
  - Assesses flood probability for project site
  - Returns: Flood risk score

- **`overpass_query(lat, lon, dist=2000) -> dict`**

  - Queries OpenStreetMap via Overpass API
  - Fetches nearby roads, buildings, infrastructure
  - Returns: Infrastructure inventory

- **`detect_settlements(lat, lon, dist=2000) -> dict`**

  - Identifies nearby villages/towns
  - Computes population proximity
  - Assesses resettlement risk

- **`classify_terrain_risk(landslide, flood, hydrology, cutfill) -> str`**

  - Combines all metrics
  - Final classification: "Very Low" / "Low" / "Medium" / "High" / "Very High"

- **`get_climate_profile(lat, lon) -> dict`**

  - Estimates rainfall, temperature from latitude/longitude
  - Uses web search for regional climate data
  - Returns: Annual rainfall, monsoon dates, temperature range

- **`advanced_gis_analysis(location: str, project_text: str) -> dict`**
  - Main orchestrator function
  - Runs all GIS sub-functions
  - Generates comprehensive spatial analysis report
  - Returns: Complete GIS assessment with terrain, risk, infrastructure findings

---

### 9. **risk_simulator.py** - Monte Carlo Risk Simulation

**Purpose:** Quantifies project cost & timeline risks using statistical modeling

**Key Function:**

- **`run_monte_carlo(base_cost, cost_cv=0.2, base_duration_days=365, duration_cv=0.25, n_sims=5000) -> dict`**

  **Parameters:**

  - `base_cost` → Estimated cost from DPR (₹)
  - `cost_cv` → Cost coefficient of variation (default 20% variability)
  - `base_duration_days` → Planned duration (days)
  - `duration_cv` → Duration variability (default 25%)
  - `n_sims` → Number of Monte Carlo simulations (default 5000)

  **Process:**

  1. Generates 5000 random scenarios using lognormal distribution
  2. Each scenario: random cost and timeline within realistic bounds
  3. Computes percentiles: P10, P50, P90
  4. Calculates overrun probability

  **Returns:**

  ```python
  {
    "cost": {
      "mean": float,
      "std": float,
      "p10": float,      # 10th percentile (best case)
      "p50": float,      # median
      "p90": float,      # 90th percentile (worst case)
      "overrun_pct_mean": float
    },
    "duration": {
      "mean_days": float,
      "std_days": float,
      "p10_days": float,
      "p50_days": float,
      "p90_days": float,
      "overrun_pct_mean": float
    }
  }
  ```

**Key Insight:** Helps identify projects with high cost/timeline volatility → flags risky projects

---

### 10. **compliance.py** - Policy Compliance Checker

**Purpose:** Evaluates DPR against 20 MDONER/DoR/NEC institutional guidelines

**Key Class:** `ComplianceChecker`

**Key Method:**

- **`check(dpr_text: str) -> dict`**

  - Evaluates against 20 compliance checkpoints:
    - **Technical (5):** Objectives, location, design, feasibility, monsoon constraints
    - **Financial (5):** BoQ justification, cost concentration, rate benchmarking, contingencies
    - **Implementation (3):** Mechanism clarity, executing agency, O&M arrangements
    - **Social/Environmental (3):** Environmental safeguards, community participation, inclusion
    - **Policy Alignment (4):** NEC alignment, state priorities, monitoring arrangements

  **For each checkpoint, returns:**

  - **"Met"** → Strong evidence in DPR
  - **"Partially Met"** → Some evidence
  - **"Not Observed"** → Little/no evidence

  **Output:**

  ```python
  {
    "compliance_matrix": {
      "guideline_1": "Met",
      "guideline_2": "Partially Met",
      ...
    },
    "compliance_score": 7.5,  # 0-10
    "summary": "narrative assessment"
  }
  ```

**Key Feature:** Converts subjective guidelines into measurable compliance matrix

---

### 11. **boq_parser.py** - Bill of Quantities Extraction & Analysis

**Purpose:** Parses cost estimates and identifies anomalies

**Key Functions:**

- **`parse_boq_from_text(text: str) -> List[Dict]`**

  - Uses regex patterns to extract BoQ items from unstructured text
  - Recognizes multiple formats:
    - `Description - Qty Unit @ Rate = Amount`
    - `1. Description: Qty Unit Rate Amount`
    - Plain `Description ₹Amount`
  - Returns: List of parsed items with qty, unit, rate, amount

- **`boq_summary(items: List) -> Dict`**

  - **Computed metrics:**
    - `total_estimated_cost` → Sum of all items
    - `items_count` → Number of BoQ lines
    - `avg_item_cost` → Mean cost per item
    - `cost_concentration_index` → HHI (Herfindahl-Hirschman Index)
      - Identifies if costs concentrated in few items (red flag)
    - `rate_variance` → Std deviation of rates (detects anomalies)
    - `missing_qty_count` → Items without quantity (data quality issue)
    - `outlier_items` → Exceptionally high/low rates

  **Output Example:**

  ```python
  {
    "items_count": 45,
    "total_estimated_cost": 5000000,
    "cost_concentration_index": 0.18,  # >0.25 is concerning
    "avg_item_cost": 111111,
    "missing_qty_count": 2,
    "outlier_items": ["High outlier: Cement - ₹15/kg"]
  }
  ```

**Key Insight:** Detects BoQ anomalies like overpricing or suspicious cost concentration

---

### 12. **benchmarks.py** - Cost Benchmarking Engine

**Purpose:** Compares project costs against government norms

**Key Class:** `CostBenchmarkEngine`

**Key Method:**

- **`benchmark(project_type: str, dpr_cost: float) -> dict`**

  - Searches web for MDONER/DoR/NEC cost norms for project type
  - Returns:
    ```python
    {
      "project_type": "Road",
      "dpr_cost": 5000000,
      "web_benchmarks": [
        {
          "title": "...",
          "body": "MDONER schedule rates: Road @ ₹...",
          "href": "..."
        }
      ]
    }
    ```

  **Use:** Finance agent uses this to flag if DPR costs are abnormally high/low

---

### 13. **web_search.py** - Web Search Integration

**Purpose:** Fetches real-time data from the internet for validation

**Key Function:**

- **`duckduckgo_search(query: str, max_results: int = 5) -> List[Dict]`**

  - Uses Serper API (Google Search wrapper)
  - Returns search results with:
    - `title` → Page title
    - `body` → Snippet/excerpt
    - `href` → URL link

  **Used by:**

  - Agents (for validation of guidelines/norms)
  - RAG search (for web validation of DPR answers)
  - Compliance checker (for policy lookups)
  - Benchmarking (for cost norms)

---

## 🔄 **Complete Evaluation Flow**

```
User uploads PDF via /upload_dpr endpoint
    ↓
dpr_loader.py extracts text from PDF
    ↓
vectorstore.py builds FAISS embeddings for semantic search
    ↓
evaluation.py orchestrates full pipeline:
    ├─ agents.py runs 5 LLM agents in parallel
    │  ├─ engineer_agent → Technical assessment
    │  ├─ finance_agent → Cost analysis
    │  ├─ risk_agent → Risk quantification
    │  ├─ policy_agent → Compliance check
    │  └─ reviewer_agent → Synthesizes all 4
    ├─ compliance.py checks 20 guidelines
    ├─ boq_parser.py extracts & analyzes costs
    ├─ gis_engine.py analyzes project location/terrain
    ├─ risk_simulator.py runs Monte Carlo
    └─ pdf_annotator.py highlights issues in PDF
    ↓
app.py returns complete evaluation:
    - AI report text
    - List of issues with severity
    - Link to annotated PDF
    - GIS analysis
    - Risk metrics
    - Compliance matrix
    - BoQ summary
```

---

## 📊 **Key Technologies**

| Component          | Technology                                  |
| ------------------ | ------------------------------------------- |
| **Framework**      | FastAPI                                     |
| **LLM Provider**   | Groq (llama-3.1-8b-instant)                 |
| **Vector DB**      | FAISS                                       |
| **Embeddings**     | Sentence Transformers (all-MiniLM-L6-v2)    |
| **PDF Processing** | PyPDF, PyMuPDF (fitz)                       |
| **Geospatial**     | OpenStreetMap, Open-Meteo API, Overpass API |
| **Web Search**     | Serper API (Google)                         |
| **LLM Chain**      | LangChain                                   |
| **Stats/Math**     | NumPy, SciPy                                |

---

## 🎯 **Summary: What Each File Does**

| File                  | Function                                                 |
| --------------------- | -------------------------------------------------------- |
| **app.py**            | FastAPI server with REST endpoints                       |
| **agents.py**         | 5 LLM agents (engineer, finance, risk, policy, reviewer) |
| **vectorstore.py**    | FAISS vector store management                            |
| **search.py**         | RAG search + Q&A system                                  |
| **dpr_loader.py**     | PDF text extraction                                      |
| **evaluation.py**     | Master orchestrator for complete evaluation              |
| **pdf_annotator.py**  | Highlights issues in PDFs                                |
| **gis_engine.py**     | Terrain, elevation, risk analysis                        |
| **risk_simulator.py** | Monte Carlo cost/timeline simulation                     |
| **compliance.py**     | 20-point compliance matrix checker                       |
| **boq_parser.py**     | Extracts and analyzes Bill of Quantities                 |
| **benchmarks.py**     | Cost benchmarking against norms                          |
| **web_search.py**     | Web search integration                                   |

This Python backend is a **sophisticated AI-powered DPR evaluation engine** that combines LLMs, geospatial analysis, financial metrics, and policy compliance into a comprehensive assessment system! 🚀
