# 🎯 Python Backend - Complete Code Flow with Examples

## End-to-End Flow: From PDF Upload to Evaluation

### Step 1: User Uploads PDF via Frontend

```typescript
// Frontend (React/Next.js)
const handleUpload = async (file: File) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch("http://localhost:8000/upload_dpr", {
    method: "POST",
    body: formData,
  });

  const data = await response.json();
  console.log(data);
};
```

---

### Step 2: FastAPI Receives & Processes

```python
# app.py - FastAPI endpoint
@app.post("/upload_dpr")
async def upload_dpr(file: UploadFile = File(...)):
    try:
        # 2.1: Save PDF to disk
        save_path = os.path.join("uploads", file.filename)
        with open(save_path, "wb") as f:
            f.write(await file.read())
        print(f"[INFO] PDF saved → {save_path}")

        # 2.2: Extract text from PDF
        docs = load_dpr_pdf(save_path)  # List[Document]
        if not docs:
            return {"error": "Failed to extract text from PDF"}

        # 2.3: Build FAISS embeddings
        dpr_text = "\n\n".join([d.page_content for d in docs])
        store.build_from_documents(docs)  # Vectorize all docs
        store.save()  # Persist to disk
        rag.vectorstore = store

        # 2.4: Set PDF path for annotation later
        dpr_eval.input_pdf_path = save_path

        # 2.5: RUN FULL EVALUATION PIPELINE
        result = dpr_eval.evaluate(dpr_text)

        # 2.6: Save evaluation history
        output_file = save_evaluation_json(file.filename, result)

        # 2.7: Return response
        return {
            "status": "success",
            "evaluation": result["report"],
            "issues": result["issues"],
            "highlighted_pdf": result["highlighted_pdf"],
            "saved_json": output_file
        }

    except Exception as e:
        traceback.print_exc()
        return JSONResponse(
            status_code=500,
            content={"error": str(e)}
        )
```

---

### Step 3: PDF Text Extraction

```python
# dpr_loader.py
from langchain_community.document_loaders import PyPDFLoader

def load_dpr_pdf(path):
    """
    Load PDF and return list of Document objects

    Example output:
    [
        Document(page_content="Page 1 text...",
                 metadata={"source": "project.pdf", "page": 0}),
        Document(page_content="Page 2 text...",
                 metadata={"source": "project.pdf", "page": 1}),
        ...
    ]
    """
    try:
        loader = PyPDFLoader(path)
        return loader.load()
    except Exception:
        return []
```

**Example Output:**

```
Page 1 extracted:
"Detailed Project Report - Road Construction
District: Dimapur, Nagaland
Project Cost: ₹50,000,000
Timeline: 18 months
..."

Page 2 extracted:
"Technical Specifications:
- Road length: 25 km
- Width: 6m
- Surface: Bituminous concrete
- Annual rainfall: 2000mm
..."
```

---

### Step 4: FAISS Vector Store Building

```python
# vectorstore.py
import faiss
import numpy as np
from sentence_transformers import SentenceTransformer

class FaissVectorStore:
    def build_from_documents(self, docs):
        """
        Convert documents to embeddings and build FAISS index

        Flow:
        1. Extract text from each document
        2. Encode using SentenceTransformer (all-MiniLM-L6-v2)
        3. Build FAISS IndexFlatL2
        4. Store metadata for retrieval
        """

        # 1. Extract texts
        texts = [d.page_content for d in docs]

        # 2. Generate embeddings (384-dimensional vectors)
        embeddings = self.model.encode(texts).astype("float32")
        # Shape: (n_docs, 384)
        # Example: [[0.12, -0.45, 0.89, ...], [0.34, 0.11, -0.22, ...], ...]

        # 3. Create FAISS index
        dim = embeddings.shape[1]  # 384
        self.index = faiss.IndexFlatL2(dim)
        self.index.add(embeddings)  # Add all vectors to index

        # 4. Store metadata for retrieval
        self.metadata = [{"text": t} for t in texts]
```

**Visualization:**

```
Input:
  Docs: ["Page 1 text", "Page 2 text", "Page 3 text"]

Embedding:
  Doc1 → [0.12, -0.45, 0.89, ..., 0.34]  (384 dims)
  Doc2 → [0.34, 0.11, -0.22, ..., 0.67]  (384 dims)
  Doc3 → [0.89, -0.12, 0.45, ..., 0.11]  (384 dims)

FAISS Index:
  ┌─────────────────────────┐
  │ Vector Space (384-dim)  │
  │                         │
  │  Doc1 *                 │
  │      Doc2 *    Doc3 *   │
  │                         │
  └─────────────────────────┘

Saved to disk:
  faiss.index     (binary FAISS index)
  metadata.pkl    (document texts)
```

---

### Step 5: Extract Project Metadata

```python
# evaluation.py - DPRAssistant.evaluate()

def extract_project_name_and_location(dpr_text: str):
    """
    Extract project name and location from DPR text

    Example DPR text:
    "Detailed Project Report
     Project Name: Road Rehabilitation Scheme
     Location: Dimapur Block, Nagaland District
     ..."

    Returns:
    ("Road Rehabilitation Scheme", "Dimapur Block, Nagaland District")
    """
    project_name = None
    location_hint = None

    for line in dpr_text.splitlines():
        lower = line.lower()
        if not project_name and ("project" in lower or "scheme" in lower):
            project_name = line.strip()
        if not location_hint and ("village" in lower or "block" in lower):
            location_hint = line.strip()
        if project_name and location_hint:
            break

    return project_name, location_hint
```

---

### Step 6: Multi-Agent Analysis

```python
# agents.py - Engineer Agent Example

def engineer_agent(self, dpr_context: str) -> str:
    """
    Senior Civil Engineer reviews DPR for technical feasibility
    """

    # Trim context to fit LLM token limit
    ctx = _trim(dpr_context, chars=1400)

    if self.strong_mode:
        # Fetch web validation
        web = duckduckgo_search(
            "MDONER DoR DPR engineering design guidelines North Eastern Region",
            max_results=4
        )
        web_ctx = "\n".join([r["body"] for r in web])[:900]
    else:
        web_ctx = ""

    # Construct LLM prompt
    prompt = f"""
You are a Senior Civil/Structural Engineer evaluating a DPR for an MDONER/DoR project
in the North Eastern Region of India.

DPR excerpt (trimmed):
{ctx}

Web evidence (authoritative sources, trimmed):
{web_ctx}

Tasks:
1. Identify major engineering issues (5 concerns max)
2. Each concern should include numeric detail (e.g., % deviation, values)
3. Provide 3 mitigation suggestions with estimated % impact
4. Give Technical Score (1-10)
5. Confidence level (low/medium/high)

STRICT OUTPUT FORMAT:
Technical Concerns:
- Concern 1: <description with numbers>
- Concern 2: ...

Mitigations:
- Mitigation 1: <description with % impact>
- Mitigation 2: ...

Scores:
- Technical Score: X/10
- Confidence: <low|medium|high>
"""

    # Invoke ChatGroq LLM
    resp = self.llm.invoke([prompt]).content.strip()

    # Example response:
    return resp

# Example LLM Response:
"""
Engineer Agent Output:
Technical Concerns:
- Concern 1: Slope angle of 42° exceeds MDONER guidelines (safe limit 35°).
  Deviation: +20%
- Concern 2: No slope protection measures specified for 8.5km section
- Concern 3: Drainage design missing hydrology calculations
  (Annual rainfall: 2000mm, runoff = 1.8 million m³/year, insufficient outlets)
- Concern 4: Cut-fill volume estimate appears low by ~25%
- Concern 5: Monsoon constraints (June-Sept) not factored into 18-month schedule

Mitigations:
- Mitigation 1: Reduce slope to 32° using retaining walls.
  Expected improvement: +30% stability margin
- Mitigation 2: Add slope drainage and bio-engineering.
  Cost impact: +8%, risk reduction: 35%
- Mitigation 3: Revise schedule to 24 months accounting for monsoon downtime.
  Feasibility improvement: 40%

Scores:
- Technical Score: 5/10
- Confidence: high

Numeric Summary:
- slope_angle: 42°
- safe_limit: 35°
- deviation: +20%
- rainfall_annual: 2000mm
- drainage_outlets: insufficient
"""
```

---

### Step 7: Finance Agent Analysis

```python
# agents.py - Finance Agent

def finance_agent(self, dpr_context: str) -> str:
    """
    Cost analyst reviews BoQ and budget feasibility
    """

    ctx = _trim(dpr_context)

    if self.strong_mode:
        web = duckduckgo_search(
            "MDONER DPR cost norms DoR schedule of rates NEC",
            max_results=4
        )
        web_ctx = "\n".join([r["body"] for r in web])[:900]
    else:
        web_ctx = ""

    prompt = f"""
You are a Senior Cost Analyst for MDONER/DoR projects.

DPR excerpt:
{ctx}

Web benchmarks:
{web_ctx}

Tasks:
1. Analyze BoQ for cost anomalies (overpricing, concentration)
2. Compare rates to standard DoR norms if visible
3. Identify high-risk cost items
4. Assess budget adequacy
5. Finance Score (1-10) + contingency assessment

Output Format:
Cost Findings:
- Total estimated cost: ₹X lakhs
- Cost concentration index: Y (0-1, >0.25 is risky)
- Major cost items: [list top 3 with %, e.g., Earthwork 35%, Concrete 28%, ...]
- Abnormal items: [list any suspiciously high/low rates]

Risk Assessment:
- Item 1: [description + %]
- Item 2: ...

Contingency Analysis:
- Current contingency: X%
- Recommended contingency: Y%
- Gap: [+Z% or -Z%]

Scores:
- Finance Score: X/10
- Risk Level: <Low|Medium|High>
"""

    resp = self.llm.invoke([prompt]).content.strip()
    return resp

# Example Finance Output:
"""
Finance Agent Output:

Cost Findings:
- Total estimated cost: ₹500 lakhs
- Cost concentration index: 0.32 (WARNING: Above 0.25, indicates concentration risk)
- Major cost items:
  * Earthwork (Cut+Fill): 45% (₹225 lakhs)
  * Road Surface (Bituminous): 28% (₹140 lakhs)
  * Drainage structures: 15% (₹75 lakhs)
  * Contingency + Admin: 12% (₹60 lakhs)

Abnormal items:
- Bituminous rate: ₹250/sqm (market norm: ₹180-200/sqm, 20-40% OVERPRICED)
- Labor provision: ₹15 lakhs for 18-month project (appears LOW for region)

Risk Assessment:
- Earthwork cost (45%) highly dependent on actual soil conditions (risk: 25%)
- Bituminous rates may not be sustainable (risk: 18%)
- Labor shortage in region during monsoon (risk: 15%)

Contingency Analysis:
- Current contingency: 5%
- Recommended contingency: 12-15% (terrain uncertainty + supply chain)
- Gap: -7% to -10% (UNDER-CONTINGENT)

Scores:
- Finance Score: 4/10
- Risk Level: High (overpricing + under-contingency = budget overrun risk)
"""
```

---

### Step 8: Compliance Check

```python
# compliance.py

class ComplianceChecker:
    GUIDELINES = [
        "Clear statement of objectives aligned with regional development",
        "Explicit identification of project location and beneficiaries",
        "Engineering design consistent with terrain, hydrology, soil",
        "Adequacy of drawings and technical specifications",
        "Demonstration of feasibility considering monsoon constraints",
        # ... 15 more guidelines
    ]

    def check(self, dpr_text: str):
        """
        Check DPR against 20 MDONER/DoR compliance points
        """

        results = {}

        for guideline in self.GUIDELINES:
            # Light-weight keyword matching
            status = self._keyword_match(dpr_text, guideline)
            results[guideline] = status

        # Example results:
        """
        {
            "guideline_1": "Met",
            "guideline_2": "Partially Met",
            "guideline_3": "Met",
            "guideline_4": "Not Observed",
            ...
        }
        """

        # Compute score: Met=1, Partially=0.5, Not=0
        score = sum(
            1 if v == "Met" else 0.5 if v == "Partially Met" else 0
            for v in results.values()
        ) / len(results) * 10  # Normalize to 0-10

        return {
            "compliance_matrix": results,
            "compliance_score": score,
            "summary": f"Compliance Score: {score:.1f}/10. "
                      f"{sum(1 for v in results.values() if v=='Met')} guidelines met, "
                      f"{sum(1 for v in results.values() if v=='Partially Met')} partially met."
        }

# Example Compliance Output:
"""
{
    "compliance_matrix": {
        "Objectives stated": "Met",
        "Location identified": "Met",
        "Engineering design": "Partially Met",  ← Missing slope analysis
        "Technical drawings": "Not Observed",   ← No cross-sections provided
        "Feasibility assessment": "Met",
        "BoQ presentation": "Partially Met",    ← Rates not justified
        "Cost benchmarking": "Not Observed",    ← No reference to norms
        ...
        "O&M arrangements": "Partially Met",
        "Environmental safeguards": "Not Observed",  ← Critical gap
        "Community participation": "Met"
    },
    "compliance_score": 5.5,
    "summary": "Compliance Score: 5.5/10. 8 guidelines met, 7 partially met, 5 not observed."
}
"""
```

---

### Step 9: BoQ Parsing & Cost Analysis

```python
# boq_parser.py

def parse_boq_from_text(text: str) -> List[Dict]:
    """
    Extract Bill of Quantities from DPR text using regex
    """

    # Pattern to match: "Description - Qty Unit @ Rate = Amount"
    patterns = [
        re.compile(r'(?P<desc>[\w\W]+?)\s*-\s*(?P<qty>[\d,\.]+)\s*(?P<unit>[a-zA-Z/%]+)\s*@\s*(?P<rate>[\d,.,]+)\s*(?:=|₹)?\s*(?P<amount>[\d,.,]+)?'),
        # ... more patterns
    ]

    items = []

    for line in text.splitlines():
        for pattern in patterns:
            match = pattern.search(line)
            if match:
                item = {
                    "desc": match.group("desc").strip(),
                    "qty": float(match.group("qty").replace(",", "")),
                    "unit": match.group("unit"),
                    "rate": float(match.group("rate").replace(",", "")),
                    "amount": float(match.group("amount").replace(",", ""))
                }
                items.append(item)
                break

    return items

# Example BoQ Items Extracted:
"""
[
    {
        "desc": "Excavation in normal soil",
        "qty": 1250.5,
        "unit": "cum",
        "rate": 150.0,
        "amount": 187575.0
    },
    {
        "desc": "Earthfill in embankment",
        "qty": 890.3,
        "unit": "cum",
        "rate": 120.0,
        "amount": 106836.0
    },
    {
        "desc": "Bituminous concrete surface",
        "qty": 5000.0,
        "unit": "sqm",
        "rate": 250.0,
        "amount": 1250000.0
    },
    ...
]
"""

def boq_summary(items: List[Dict]) -> Dict:
    """Analyze BoQ for anomalies"""

    amounts = [it["amount"] for it in items if not math.isnan(it["amount"])]
    total_cost = sum(amounts)

    # Cost concentration index (HHI)
    shares = [(amt / total_cost) ** 2 for amt in amounts]
    hhi = sum(shares)  # >0.25 indicates concerning concentration

    return {
        "items_count": len(items),
        "total_estimated_cost": total_cost,
        "avg_item_cost": total_cost / len(items),
        "cost_concentration_index": hhi,
        "outlier_items": identify_outliers(items),  # High/low rate anomalies
    }

# Example Summary:
"""
{
    "items_count": 45,
    "total_estimated_cost": 5000000,
    "avg_item_cost": 111111,
    "cost_concentration_index": 0.18,
    "outlier_items": [
        "HIGH OUTLIER: Bituminous - ₹250/sqm (normal: ₹180-200)",
        "LOW OUTLIER: Labor - ₹8/day (normal: ₹15-20)"
    ]
}
"""
```

---

### Step 10: GIS Analysis

```python
# gis_engine.py

def advanced_gis_analysis(location: str, project_text: str) -> Dict:
    """
    Comprehensive geospatial analysis
    """

    # Step 1: Geocode location
    lat, lon = geocode_location(location)
    # Returns: (25.9010, 93.7256) for "Dimapur, Nagaland"

    # Step 2: Get elevation grid
    dem = get_dem_grid(lat, lon, steps=15)
    # Returns: 15×15 numpy array of elevation values
    """
    array([[1200, 1210, 1220, ...],
           [1215, 1225, 1235, ...],
           [1220, 1230, 1240, ...],
           ...])
    """

    # Step 3: Analyze terrain
    cut_fill = estimate_cut_fill(dem)
    landslide = compute_landslide_risk(dem)
    flood = estimate_flood_risk(dem, osm_data)
    hydrology = hydrology_flow_analysis(dem)

    # Step 4: Query OpenStreetMap for infrastructure
    osm = overpass_query(lat, lon)
    settlements = detect_settlements(lat, lon)

    # Step 5: Get climate profile
    climate = get_climate_profile(lat, lon)

    # Step 6: Classify overall terrain risk
    terrain_risk = classify_terrain_risk(
        landslide,
        flood,
        hydrology,
        cut_fill
    )  # "High" or "Medium" or "Low"

    return {
        "location": location,
        "coordinates": {"lat": lat, "lon": lon},
        "elevation": cut_fill,
        "terrain_risks": {
            "landslide_risk": landslide["classification"],
            "landslide_index": landslide["index"],
            "flood_risk": flood["classification"],
            ...
        },
        "hydrology": hydrology,
        "climate": climate,
        "infrastructure": {
            "nearby_roads": len(osm["roads"]),
            "nearby_settlements": settlements
        },
        "overall_terrain_classification": terrain_risk
    }

# Example GIS Output:
"""
{
    "location": "Dimapur, Nagaland",
    "coordinates": {"lat": 25.9010, "lon": 93.7256},
    "elevation": {
        "mean_m": 1250,
        "min_m": 1100,
        "max_m": 1450,
        "roughness_index": 89.3,
        "estimated_cut_fill_m3": 1500000
    },
    "terrain_risks": {
        "landslide_risk": "High",
        "landslide_index": 0.72,
        "flood_risk": "Medium",
        "flood_index": 0.45
    },
    "climate": {
        "annual_rainfall": 2000,
        "monsoon_months": "June-September",
        "avg_temperature": "15-35°C"
    },
    "infrastructure": {
        "nearby_roads": 2,
        "nearby_settlements": [
            {"name": "Dimapur", "distance_km": 0.5}
        ]
    },
    "overall_terrain_classification": "High Risk"
}
"""
```

---

### Step 11: Risk Simulation (Monte Carlo)

```python
# risk_simulator.py

def run_monte_carlo(
    base_cost=5000000,
    cost_cv=0.2,         # 20% variability
    base_duration_days=365,
    duration_cv=0.25,    # 25% variability
    n_sims=5000
):
    """
    Run 5000 Monte Carlo simulations to estimate cost/timeline overruns
    """

    rng = np.random.default_rng(seed=42)

    # Compute lognormal parameters
    def lognorm_params(mean, cv):
        sigma = np.sqrt(np.log(1 + cv**2))
        mu = np.log(mean) - 0.5 * sigma**2
        return mu, sigma

    mu_c, sigma_c = lognorm_params(base_cost, cost_cv)
    mu_d, sigma_d = lognorm_params(base_duration_days, duration_cv)

    # Generate 5000 random simulations
    costs = rng.lognormal(mu_c, sigma_c, n_sims)
    durations = rng.lognormal(mu_d, sigma_d, n_sims)

    # Compute overrun %
    cost_over = (costs - base_cost) / base_cost * 100
    dur_over = (durations - base_duration_days) / base_duration_days * 100

    # Compute percentiles
    return {
        "n_sims": 5000,
        "cost": {
            "mean": np.mean(costs),           # 5,600,000
            "std": np.std(costs),             # 1,200,000
            "p10": np.percentile(costs, 10),  # 4,100,000  (optimistic)
            "p50": np.percentile(costs, 50),  # 5,400,000  (realistic/median)
            "p90": np.percentile(costs, 90),  # 7,300,000  (pessimistic)
            "overrun_pct_mean": np.mean(cost_over)  # 12.0% average overrun
        },
        "duration": {
            "mean_days": np.mean(durations),     # 420
            "std_days": np.std(durations),       # 105
            "p10_days": np.percentile(..., 10),  # 280 days
            "p50_days": np.percentile(..., 50),  # 405 days
            "p90_days": np.percentile(..., 90),  # 580 days
            "overrun_pct_mean": np.mean(dur_over)  # 15.2% average overrun
        }
    }

# How to interpret output:
"""
Cost Analysis:
- There's a 10% chance the actual cost will be < ₹41 lakh (P10)
- There's a 50% chance the actual cost will be < ₹54 lakh (P50/median)
- There's a 90% chance the actual cost will be < ₹73 lakh (P90)
- On average, projects overrun by 12% → expect ~₹56 lakh actual vs ₹50 lakh budgeted

Timeline Analysis:
- 10% chance: 280 days (best case)
- 50% chance: 405 days (realistic, 18-month plan = 545 days)
- 90% chance: 580 days (could extend to 19 months)
- Average overrun: +15.2% of scheduled duration
"""
```

---

### Step 12: PDF Annotation

```python
# pdf_annotator.py

def annotate_pdf(input_path: str, issues: List[Dict], project_title: str) -> str:
    """
    Create visually annotated PDF with issues highlighted
    """

    # Open PDF
    doc = fitz.open(input_path)

    # Add header banner to first page
    add_header_banner(doc[0], project_title)

    # Highlight issues on relevant pages
    for issue in issues:
        page_num = issue.get("page", 0)
        if page_num >= 0 and page_num < len(doc):
            page = doc[page_num]

            snippet = issue.get("snippet")
            severity = issue.get("severity", "low")
            comment = issue.get("note", "")

            # Highlight based on severity
            colors = {
                "high": (0.90, 0.10, 0.10),    # Red
                "medium": (0.98, 0.58, 0.08),  # Orange
                "low": (0.10, 0.45, 0.85)      # Blue
            }

            highlight_issue_on_page(page, snippet, severity, comment)

    # Add summary statistics page
    total_issues, severity_counts, per_page, issues_by_page = compute_issue_stats(issues)
    summary_page = doc.new_page()
    add_legend_and_summary(summary_page, total_issues, severity_counts)

    # Save annotated PDF
    output_dir = "annotated"
    os.makedirs(output_dir, exist_ok=True)

    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    output_path = os.path.join(output_dir, f"{project_title}_{timestamp}_annotated.pdf")

    doc.save(output_path)
    doc.close()

    return output_path

# Annotation Example:
"""
Original PDF Page 3:
"Slope angle: 42 degrees
No slope protection measures specified
..."

After Annotation:
[RED HIGHLIGHT] Slope angle: 42 degrees
[Comment: HIGH] Slope angle exceeds MDONER guidelines (safe: 35°). Deviation: +20%

[ORANGE HIGHLIGHT] No slope protection measures specified
[Comment: MEDIUM] Slope stabilization plan required per design standards

Summary Page:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DIGITAL DPR REVIEW – AI ANNOTATED REPORT
PROJECT: Road Rehabilitation Scheme, Dimapur
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ISSUE SUMMARY:
  🔴 High Severity:   8 issues
  🟠 Medium Severity: 12 issues
  🔵 Low Severity:    5 issues

  TOTAL: 25 issues identified

ISSUES BY PAGE:
  Page 1:  2 issues (1 HIGH, 1 LOW)
  Page 2:  0 issues
  Page 3:  5 issues (3 HIGH, 2 MEDIUM)
  ...
  Page 20: 1 issue (MEDIUM)
"""
```

---

### Step 13: Complete Evaluation Return

```python
# evaluation.py - Final output from DPRAssistant.evaluate()

{
    "status": "success",

    "report": """
    EXECUTIVE SUMMARY: DPR EVALUATION REPORT
    ==========================================

    Project: Road Rehabilitation Scheme, Dimapur, Nagaland
    Total Score: 5.2/10 (Conditional Approval - Major Revisions Required)

    KEY FINDINGS:

    1. TECHNICAL FEASIBILITY (Score: 5/10) - NEEDS REVISION
       - Slope angle of 42° exceeds safe limits (36% above recommendation)
       - No slope protection mechanisms specified
       - Drainage design incomplete for 2000mm annual rainfall
       - Risk: High landslide probability (0.72 index) during monsoon
       - Mitigation: Reduce slope to 32°, add retaining walls (cost +8%)

    2. FINANCIAL ANALYSIS (Score: 4/10) - HIGH RISK
       - Total cost: ₹500 lakhs (appears reasonable initially)
       - Cost concentration issue: 45% spent on earthwork (risky if soil varies)
       - Bituminous rates 20% above market norm (₹250 vs ₹180-200)
       - Contingency only 5% (recommend 12-15% given terrain uncertainty)
       - Risk: 12% average cost overrun expected (₹56L actual vs ₹50L budgeted)

    3. RISK MANAGEMENT (Score: 6.5/10) - MODERATE
       - Monte Carlo Analysis (5000 simulations):
         * P50 (realistic): ₹54 lakhs, 405 days
         * P90 (pessimistic): ₹73 lakhs, 580 days
       - Landslide risk in monsoon: HIGH
       - Flood risk: MEDIUM
       - Timeline inadequate for monsoon constraints

    4. POLICY COMPLIANCE (Score: 5.5/10) - PARTIALLY MET
       - 8/20 guidelines fully met
       - 7/20 guidelines partially met
       - 5/20 guidelines not observed (GAPS):
         * Environmental impact assessment incomplete
         * Community participation plan missing
         * O&M sustainability not demonstrated

    RECOMMENDATIONS:
    1. Revise slope design to 32° maximum with retaining walls
    2. Adjust contingency from 5% to 15% (cost increase ~₹50L)
    3. Develop detailed environmental safeguard plan
    4. Extend timeline from 18 to 24 months to account for monsoon
    5. Provide community consultation documentation

    VERDICT: CONDITIONAL APPROVAL
    - Fix 5 critical gaps listed above
    - Resubmit revised DPR for final approval
    """,

    "issues": [
        {"snippet": "Slope angle 42°", "severity": "high", "page": 3, ...},
        {"snippet": "No slope protection", "severity": "high", "page": 3, ...},
        {"snippet": "Drainage incomplete", "severity": "medium", "page": 4, ...},
        ...
        {"total": 25, "high": 8, "medium": 12, "low": 5}
    ],

    "highlighted_pdf": "http://localhost:8000/annotated/road_scheme_20251220_123456.pdf",

    "gis_analysis": {
        "location": "Dimapur, Nagaland",
        "terrain_risks": {
            "landslide_risk": "High",
            "flood_risk": "Medium"
        },
        "climate": {"annual_rainfall": 2000, "monsoon": "June-Sept"}
    },

    "risk_summary": {
        "cost": {
            "p50": 5400000,
            "p90": 7300000,
            "overrun_pct_mean": 12.0
        },
        "duration": {
            "p50_days": 405,
            "p90_days": 580,
            "overrun_pct_mean": 15.2
        }
    },

    "compliance_matrix": {
        "objectives_clear": "Met",
        "location_identified": "Met",
        "technical_design": "Partially Met",
        "drawings_provided": "Not Observed",
        ...
    },

    "boq_summary": {
        "items_count": 45,
        "total_cost": 5000000,
        "cost_concentration": 0.32,
        "anomalies": ["Bituminous 20% overpriced"]
    }
}
```

---

## Summary: Complete Flow

```
USER UPLOADS PDF
    ↓
FastAPI /upload_dpr endpoint
    ├─ Save PDF to disk
    ├─ Extract text via dpr_loader.py
    ├─ Build FAISS embeddings
    ├─ Call DPRAssistant.evaluate()
    │  ├─ 5 LLM Agents analyze
    │  ├─ GIS engine analyzes location
    │  ├─ Risk simulator runs Monte Carlo
    │  ├─ BoQ parser extracts costs
    │  ├─ Compliance checker validates
    │  └─ PDF annotator creates highlighted PDF
    ├─ Save evaluation to history JSON
    └─ Return complete evaluation object
        ↓
FRONTEND RECEIVES
    ├─ Full AI report text
    ├─ List of 25 issues with severity
    ├─ Link to download annotated PDF
    ├─ Risk percentile analysis
    ├─ GIS terrain assessment
    └─ Compliance scorecard
        ↓
USER SEES
    ├─ Executive summary
    ├─ Technical concerns highlighted
    ├─ Financial risks flagged
    ├─ GIS map visualization
    ├─ Cost overrun probabilities (P50, P90)
    └─ Approval recommendation (Approve/Conditional/Reject)
```

This complete flow transforms a raw DPR into actionable insights! 🚀
