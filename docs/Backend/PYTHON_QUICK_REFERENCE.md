# ⚡ Python Backend - Quick Reference Guide

## File Quick Reference

| File                  | Lines | Purpose                 | Key Functions                                       |
| --------------------- | ----- | ----------------------- | --------------------------------------------------- |
| **app.py**            | 256   | Main FastAPI server     | `/upload_dpr`, `/ask`, `/health`                    |
| **agents.py**         | 528   | Multi-agent AI system   | 5 agents: engineer, finance, risk, policy, reviewer |
| **evaluation.py**     | 752   | Evaluation orchestrator | `evaluate()` master function                        |
| **pdf_annotator.py**  | 320   | PDF highlighting        | `annotate_pdf()`, highlight issues                  |
| **gis_engine.py**     | 311   | Geospatial analysis     | Terrain, slope, landslide, flood risk               |
| **vectorstore.py**    | 70    | FAISS vector DB         | Build, save, load, query embeddings                 |
| **search.py**         | 50    | RAG Q&A                 | `search_and_summarize()`                            |
| **dpr_loader.py**     | 10    | PDF text extraction     | `load_dpr_pdf()`                                    |
| **risk_simulator.py** | 60    | Monte Carlo simulation  | `run_monte_carlo()`                                 |
| **boq_parser.py**     | 113   | Cost extraction         | `parse_boq_from_text()`                             |
| **compliance.py**     | 129   | Policy compliance       | 20-point guideline checker                          |
| **benchmarks.py**     | 30    | Cost benchmarking       | Web-assisted comparison                             |
| **web_search.py**     | 30    | Web search API          | `duckduckgo_search()` via Serper                    |

---

## Typical Workflow

### 1. User uploads PDF

```bash
POST /upload_dpr
Content-Type: multipart/form-data
Body: {file: project.pdf}
```

### 2. FastAPI processes

```
1. Save PDF → uploads/
2. Extract text → dpr_loader.py
3. Build FAISS → vectorstore.py
4. Run evaluation → evaluation.py
5. Return results
```

### 3. Evaluation pipeline

```
DPR Text
  ├─ 5 Agents (LLM-based)
  ├─ GIS Analysis
  ├─ Risk Simulation
  ├─ BoQ Parsing
  ├─ Compliance Check
  └─ PDF Annotation
```

### 4. Response to frontend

```json
{
  "status": "success",
  "evaluation": "Full AI report...",
  "issues": [...],
  "highlighted_pdf": "URL to download",
  "gis_analysis": {...},
  "risk_summary": {...}
}
```

---

## Environment Variables Needed

```bash
# .env file
GROQ_API_KEY=your_groq_api_key_here
SERPER_API_KEY=your_serper_api_key_here

# Optional
AGENT_MODEL=llama-3.1-8b-instant
```

---

## Key Classes & Methods

### MultiAgentSystem (agents.py)

```python
from src.agents import MultiAgentSystem

mas = MultiAgentSystem(strong_mode=True)

# Each returns string output:
engineer_analysis = mas.engineer_agent(dpr_text)
finance_analysis = mas.finance_agent(dpr_text)
risk_analysis = mas.risk_agent(dpr_text)
policy_analysis = mas.policy_agent(dpr_text)
final_report = mas.reviewer_agent(engineer_analysis,
                                  finance_analysis,
                                  risk_analysis,
                                  policy_analysis)
```

### FaissVectorStore (vectorstore.py)

```python
from src.vectorstore import FaissVectorStore

store = FaissVectorStore("dpr_faiss_store")

# Build new index
store.build_from_documents(documents)
store.save()

# Load existing index
store.safe_load()

# Query
results = store.query("what is project cost?", top_k=5)
```

### RAGSearch (search.py)

```python
from src.search import RAGSearch

rag = RAGSearch(persist_dir="dpr_faiss_store")

# Q&A
answer = rag.search_and_summarize("Project details", top_k=5)
```

### DPRAssistant (evaluation.py)

```python
from src.evaluation import DPRAssistant

assistant = DPRAssistant()
assistant.input_pdf_path = "path/to/file.pdf"

# Full evaluation
result = assistant.evaluate(dpr_text)
# Returns: {"report": "...", "issues": [...], "highlighted_pdf": "..."}
```

### PDF Annotator (pdf_annotator.py)

```python
from src.pdf_annotator import annotate_pdf

issues = [
    {"snippet": "text", "severity": "high", "note": "Issue"},
    ...
]

output_pdf = annotate_pdf("input.pdf", issues, "Project Name")
# Returns: path to /annotated/output.pdf
```

### GIS Engine (gis_engine.py)

```python
from src.gis_engine import advanced_gis_analysis

result = advanced_gis_analysis("Dimapur, Nagaland", project_text)
# Returns: {"elevation": {...}, "terrain_risks": {...}, ...}
```

### Risk Simulator (risk_simulator.py)

```python
from src.risk_simulator import run_monte_carlo

result = run_monte_carlo(
    base_cost=5000000,
    cost_cv=0.2,
    base_duration_days=365,
    duration_cv=0.25,
    n_sims=5000
)
# Returns: {"cost": {...}, "duration": {...}}
```

### BoQ Parser (boq_parser.py)

```python
from src.boq_parser import parse_boq_from_text, boq_summary

items = parse_boq_from_text(dpr_text)
summary = boq_summary(items)
# Returns: {"items_count": 45, "total_cost": 5000000, ...}
```

---

## API Endpoints

### 1. Upload & Evaluate DPR

```
POST /upload_dpr
Content-Type: multipart/form-data

Request: Binary PDF file
Response:
{
  "status": "success",
  "evaluation": "string",
  "issues": [{"snippet": "", "severity": "", ...}],
  "highlighted_pdf": "url",
  "saved_json": "path"
}
```

### 2. Ask Question (RAG Search)

```
POST /ask
Content-Type: application/json

Request:
{
  "query": "What is the project cost?",
  "top_k": 5
}

Response:
{
  "answer": "Based on the DPR...[DPR] The project cost is..."
}
```

### 3. Re-evaluate (without re-upload)

```
POST /evaluate_dpr

Response: Same as /upload_dpr response
```

### 4. Web Search

```
GET /search_web?q=your+query

Response:
{
  "query": "your query",
  "results": [
    {"title": "...", "body": "...", "href": "..."},
    ...
  ]
}
```

### 5. Health Check

```
GET /health

Response:
{"status": "running"}
```

### 6. List Images

```
GET /gis_images
GET /risk_images

Response:
{"files": ["image1.png", "image2.jpg", ...]}
```

---

## Common Output Examples

### Agent Output Structure

```
Engineer Agent Output:
Technical Concerns:
- Concern 1: Slope angle of 45° exceeds safe limit (recommend 35%)
- Concern 2: Missing drainage specification for high-rainfall zone

Mitigations:
- Install retaining wall (improves stability by ~25%)

Technical Score: 6/10
Confidence: medium

Numeric Summary:
- slope_angle: 45%
- safe_limit: 35%
- deviation: +28%
```

### Issue Example

```python
{
    "snippet": "Slope stabilization not specified",
    "severity": "high",
    "note": "Critical gap in design - affects feasibility",
    "issue": "TECHNICAL: Insufficient slope stabilization measures",
    "page": 5,
    "issue_type": "technical",
    "meta": {
        "severity": "high",
        "issue": "TECHNICAL: Insufficient slope stabilization measures",
        "note": "Critical gap in design - affects feasibility"
    }
}
```

### GIS Analysis Example

```python
{
    "coordinates": {"lat": 25.9010, "lon": 93.7256},
    "elevation": {
        "mean_m": 1250,
        "roughness_index": 89.3
    },
    "terrain_risks": {
        "landslide_risk": "High",
        "flood_risk": "Medium"
    }
}
```

### Risk Percentiles Example

```python
{
    "p10": 4100000,     # 10% chance of < ₹41 lakh
    "p50": 5400000,     # 50% chance of < ₹54 lakh (realistic)
    "p90": 7300000,     # 90% chance of < ₹73 lakh
    "overrun_pct_mean": 12.5  # Average 12.5% overrun
}
```

---

## Debugging Tips

### 1. Check if FAISS index exists

```python
import os
if os.path.exists("dpr_faiss_store/faiss.index"):
    print("Index found")
else:
    print("Need to upload PDF first")
```

### 2. View stored documents

```python
from src.vectorstore import FaissVectorStore
store = FaissVectorStore("dpr_faiss_store")
store.safe_load()
for doc in store.metadata[:3]:
    print(doc["text"][:100])
```

### 3. Test an agent

```python
from src.agents import MultiAgentSystem
mas = MultiAgentSystem()
result = mas.engineer_agent("sample text...")
print(result)
```

### 4. Query FAISS directly

```python
from src.vectorstore import FaissVectorStore
store = FaissVectorStore("dpr_faiss_store")
store.safe_load()
results = store.query("project cost", top_k=3)
for r in results:
    print(f"Distance: {r['distance']}, Text: {r['metadata']['text'][:50]}")
```

### 5. Check web search

```python
from src.web_search import duckduckgo_search
results = duckduckgo_search("MDONER DPR guidelines", max_results=3)
for r in results:
    print(r["title"], r["href"])
```

---

## Performance Tuning

### Speed Up Evaluation

1. Set `strong_mode=False` (agents skip web search)
2. Reduce `max_tokens` in agent LLM
3. Skip GIS analysis if location not critical
4. Use smaller Monte Carlo `n_sims` (e.g., 1000 instead of 5000)

### Reduce Memory Usage

1. Process smaller PDFs (<100 pages)
2. Use `top_k=3` instead of `top_k=5` in FAISS queries
3. Clear old evaluation history files
4. Use GPU for embeddings (if available)

### Scale for Multiple Users

1. Use connection pooling for APIs
2. Implement caching layer (Redis)
3. Queue long-running tasks (Celery)
4. Distribute agents across workers

---

## Directory Structure

```
backend/evaluations/
├── app.py                          # Main entry
├── requirements.txt                # Dependencies
├── src/
│   ├── __init__.py
│   ├── agents.py                   # 5 agents
│   ├── evaluation.py               # Orchestrator
│   ├── vectorstore.py              # FAISS
│   ├── search.py                   # RAG
│   ├── dpr_loader.py               # PDF loading
│   ├── pdf_annotator.py            # Highlighting
│   ├── gis_engine.py               # Geospatial
│   ├── risk_simulator.py           # Monte Carlo
│   ├── boq_parser.py               # Cost parsing
│   ├── compliance.py               # Policy check
│   ├── benchmarks.py               # Cost bench
│   ├── web_search.py               # Search API
│   └── llm_engine.py               # LLM wrapper (optional)
│
├── uploads/                        # Uploaded PDFs
├── annotated/                      # Highlighted PDFs
├── dpr_faiss_store/               # FAISS index
│   ├── faiss.index                # Binary index
│   └── metadata.pkl               # Metadata
├── gis_outputs/                    # GIS visualizations
│   └── gis_cache.json             # API cache
├── evaluations/history/            # JSON records
└── .env                           # Secrets
```

---

## One-Liner Commands

### Start server

```bash
uvicorn app:app --reload --port 8000
```

### Test upload

```bash
curl -X POST -F "file=@test.pdf" http://localhost:8000/upload_dpr
```

### Test query

```bash
curl -X POST http://localhost:8000/ask \
  -H "Content-Type: application/json" \
  -d '{"query": "project cost", "top_k": 5}'
```

### Check health

```bash
curl http://localhost:8000/health
```

---

## Common Issues & Fixes

| Issue                    | Cause                    | Fix                             |
| ------------------------ | ------------------------ | ------------------------------- |
| "GROQ_API_KEY not found" | Missing env var          | Set in `.env`                   |
| FAISS index not found    | No PDF uploaded          | Upload PDF first                |
| Slow LLM responses       | API latency              | Use `strong_mode=False`         |
| PDF annotation fails     | Snippet not found in PDF | Issues are auto-skipped         |
| GIS coordinates invalid  | Wrong location format    | Ensure valid city/district name |
| Memory spike             | Large PDF (>200 pages)   | Process smaller PDFs            |
| Serper API limit         | Too many web searches    | Cache or rate-limit             |

---

This quick reference covers the essentials for working with the Python backend! 🚀
