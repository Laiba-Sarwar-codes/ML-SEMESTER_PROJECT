# Bilingual Job Description Analyzer

> ML Semester Project — mBERT + ANN + Agentic AI

A full-stack AI-powered web application that analyzes **English and Urdu job descriptions**, classifies them into job categories, extracts skills, identifies skill gaps, and generates career recommendations using transformer-based NLP, deep learning, and agentic reasoning.

---

## Assignment Requirement Mapping

| Requirement | Implementation |
|---|---|
| Real-world ML problem | Pakistani bilingual job market skill analysis |
| SOTA technique | bert-base-multilingual-cased (mBERT) |
| Deep learning / transformer | mBERT (768-dim CLS) + MLPClassifier ANN |
| Python code | FastAPI backend, scikit-learn, transformers, torch |
| Dataset | job_data.csv (bilingual, 25 samples) |
| Features | Text cleaning, mBERT embeddings, TF-IDF |
| Visualization | Recharts: bar, pie, radar, confusion matrix |
| Results & analysis | Dashboard page with classification report |
| Agentic AI | 6-step reasoning pipeline with trace |
| Ensemble comparison | LR + RF + VotingClassifier vs mBERT+ANN |

---

## Tech Stack

### Backend
- **Python** — core language
- **FastAPI** — REST API framework
- **Uvicorn** — ASGI server
- **Transformers** (HuggingFace) — mBERT model
- **PyTorch** — mBERT inference
- **scikit-learn** — MLPClassifier, TF-IDF, LR, RF, VotingClassifier
- **Pandas / NumPy** — data handling
- **Joblib** — model persistence
- **ReportLab** — PDF report generation

### Frontend
- **React 18** + **Vite**
- **Tailwind CSS** — styling
- **React Router v6** — routing
- **Recharts** — charts (bar, pie, radar)
- **Axios** — API calls
- **react-hot-toast** — notifications
- **Sora** (font) + **Noto Nastaliq Urdu** (Urdu text)

---

## Folder Structure

```
bilingual-job-analyzer/
├── backend/
│   ├── app/
│   │   ├── main.py             # FastAPI app + all endpoints
│   │   ├── model.py            # mBERT + ANN training & inference
│   │   ├── preprocessing.py    # English & Urdu text cleaning
│   │   ├── skill_extraction.py # Bilingual skill extraction
│   │   ├── agent.py            # Agentic reasoning layer
│   │   ├── schemas.py          # Pydantic models
│   │   ├── metrics.py          # Metrics retrieval
│   │   └── report_generator.py # PDF report (ReportLab)
│   ├── data/
│   │   └── job_data.csv        # Bilingual job dataset
│   ├── models/                 # Saved model files (auto-generated)
│   │   ├── classifier.pkl
│   │   ├── label_encoder.pkl
│   │   ├── tfidf_model.pkl
│   │   └── metrics.json
│   ├── requirements.txt
│   ├── .env.example
│   └── README.md
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Hero.jsx
    │   │   ├── AnalyzerForm.jsx
    │   │   ├── ResultsDashboard.jsx
    │   │   ├── SkillChips.jsx
    │   │   ├── RecommendationCard.jsx
    │   │   ├── MetricsDashboard.jsx
    │   │   ├── CategoryGuide.jsx
    │   │   └── Footer.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Analyze.jsx
    │   │   ├── Dashboard.jsx
    │   │   └── About.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    └── .env.example
```

---

## Setup & Running

### Prerequisites
- Python 3.9+
- Node.js 18+
- npm or yarn
- ~4GB RAM (for mBERT model)
- Internet connection (first run downloads mBERT ~700MB)

### Backend Setup

```bash
cd backend

# Create virtual environment (recommended)
python -m venv venv
source venv/bin/activate        # Linux/Mac
# or: venv\Scripts\activate     # Windows

# Install dependencies
pip install -r requirements.txt

# Copy env file
cp .env.example .env

# Start the backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**First Run Note:** On first startup, the backend will:
1. Download `bert-base-multilingual-cased` from HuggingFace (~700MB)
2. Generate mBERT embeddings for all training samples
3. Train ANN, LR, RF, and Ensemble models
4. Save model files to `backend/models/`

This takes **5–15 minutes** depending on hardware. Subsequent startups load from disk in seconds.

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Copy env file
cp .env.example .env

# Start development server
npm run dev
```

Open **http://localhost:5173** in your browser.

> Make sure the backend is running on port 8000 before using the frontend.

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Health check |
| POST | `/api/analyze-job` | Analyze a bilingual job description |
| GET | `/api/sample-jobs` | Get 5 sample jobs (one per category) |
| GET | `/api/metrics` | Model metrics, accuracy, F1, confusion matrix |
| POST | `/api/download-report` | Generate and return PDF report |
| GET | `/api/categories` | Ideal skill profiles per category |

### POST /api/analyze-job

**Request:**
```json
{
  "description_en": "We need a Python Developer with SQL and machine learning skills...",
  "description_ur": "ہم ایک پروگرامنگ ماہر تلاش کر رہے ہیں..."
}
```

**Response:**
```json
{
  "predicted_category": "IT",
  "confidence": 0.87,
  "skills_detected": ["python", "sql", "machine learning"],
  "english_skills": ["python", "sql", "machine learning"],
  "urdu_skills": ["پروگرامنگ"],
  "missing_must_have": ["data analysis"],
  "missing_nice_to_have": ["web development"],
  "recommendations": [...],
  "cleaned_text": "...",
  "agent_reasoning_steps": [...]
}
```

---

## Pages

| Page | Route | Description |
|---|---|---|
| Home | `/` | Hero, features, how it works, category guide |
| Analyze | `/analyze` | Job input form + results panel |
| Dashboard | `/dashboard` | Model metrics, charts, confusion matrix |
| About | `/about` | Project documentation, tech stack |

---

## Viva Explanation Points

### What is mBERT?
bert-base-multilingual-cased is a pre-trained transformer model from Google that handles 104 languages. It uses WordPiece tokenization and produces a 768-dimensional CLS (classification) token embedding that captures the semantic meaning of the entire input sequence — both English and Urdu text in our case.

### Why ANN (MLPClassifier)?
The MLP classifier learns non-linear decision boundaries in the 768-dimensional embedding space. With two hidden layers (256, 128 neurons) using ReLU activation and Adam optimizer, it achieves better classification than simple linear classifiers on the dense feature space provided by mBERT.

### What is Agentic AI?
Agentic AI refers to systems that reason step-by-step, make decisions, and take actions toward a goal — similar to how a human career counselor would analyze a job posting. Our agent performs 6 sequential reasoning steps with full transparency: preprocessing → embedding → classification → skill extraction → gap analysis → recommendation.

### Why Ensemble?
The assignment CLO mentions ensemble/reinforcement. We implement a VotingClassifier (LR + RF soft voting) as a TF-IDF-based baseline ensemble, and compare it against our primary mBERT+ANN model. This demonstrates the advantage of transformer-based representations over classical bag-of-words approaches.

---

## Limitations

- Dataset is small (25 samples) — proof-of-concept scale
- mBERT inference is slow on CPU (~2-5 seconds per request)
- Urdu skill matching is substring-based (not morphologically aware)
- Ideal profiles are handcrafted knowledge bases

## Future Improvements

- Fine-tune mBERT on larger Pakistani job portal data
- NER-based skill extraction replacing regex
- GPU deployment for real-time inference
- CV vs Job Description matching
- Reinforcement learning for recommendation personalization
