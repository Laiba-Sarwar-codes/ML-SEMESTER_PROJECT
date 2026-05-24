"""
FastAPI backend — serves all endpoints expected by the bilingual-job-analyzer React frontend.
ML logic from the working job-analyzer-final project.
"""
import logging, os
from contextlib import asynccontextmanager
from typing import List

import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response

from app.agent import IDEAL_PROFILE, run_agent
from app.metrics import fetch_metrics
from app.model import DATA_PATH, load_models, predict, map_category
from app.preprocessing import clean_english, clean_urdu, combine_texts
from app.report_generator import generate_pdf_report
from app.schemas import (
    CategoryInfo, JobAnalysisRequest, JobAnalysisResponse,
    ModelMetrics, ReportRequest, SampleJob,
)
from app.skill_extraction import extract_all_skills

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Starting up: loading/training models...")
    load_models()
    logger.info("Ready.")
    yield


app = FastAPI(
    title="Bilingual Job Description Analyzer API",
    version="2.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], allow_credentials=True,
    allow_methods=["*"], allow_headers=["*"],
)


@app.get("/")
def root():
    return {
        "status": "healthy",
        "message": "Bilingual Job Description Analyzer API is running",
        "version": "2.0.0",
    }


@app.post("/api/analyze-job", response_model=JobAnalysisResponse)
def analyze_job(req: JobAnalysisRequest):
    if not req.description_en.strip() and not req.description_ur.strip():
        raise HTTPException(status_code=422,
                            detail="At least one of description_en or description_ur must be non-empty.")

    en_clean = clean_english(req.description_en)
    ur_clean = clean_urdu(req.description_ur)
    combined = combine_texts(req.description_en, req.description_ur)

    if not combined.strip():
        raise HTTPException(status_code=422, detail="No usable text found after cleaning.")

    try:
        category, confidence = predict(combined)
    except Exception as e:
        logger.error(f"Prediction error: {e}")
        raise HTTPException(status_code=500, detail=f"Model inference failed: {str(e)}")

    skills_data = extract_all_skills(en_clean, ur_clean)
    agent_result = run_agent(
        category=category, confidence=confidence,
        en_text=en_clean, ur_text=ur_clean,
        skills_all=skills_data["all_skills"],
        en_skills=skills_data["english_skills"],
        ur_skills=skills_data["urdu_skills"],
    )

    return JobAnalysisResponse(
        predicted_category=category,
        confidence=confidence,
        skills_detected=skills_data["all_skills"],
        english_skills=skills_data["english_skills"],
        urdu_skills=skills_data["urdu_skills"],
        missing_must_have=agent_result["missing_must_have"],
        missing_nice_to_have=agent_result["missing_nice_to_have"],
        recommendations=agent_result["recommendations"],
        cleaned_text=combined[:500],
        agent_reasoning_steps=agent_result["agent_reasoning_steps"],
    )


def _safe_str(val) -> str:
    if val is None: return ""
    s = str(val).strip()
    return "" if s.lower() == "nan" else s


@app.get("/api/sample-jobs", response_model=List[SampleJob])
def get_sample_jobs():
    try:
        df = pd.read_csv(DATA_PATH)
        df.columns = [c.lstrip('\ufeff') for c in df.columns]
        df["description_en"]  = df["description_en"].fillna("")
        df["description_ur"]  = df["description_ur"].fillna("")
        df["category"]        = df["category"].fillna("Other")
        df["broad_category"]  = df["category"].apply(map_category)

        samples = []
        for cat in ["IT", "Design", "Teaching", "Management", "Other"]:
            subset = df[df["broad_category"] == cat]
            if not subset.empty:
                row = subset.sample(1, random_state=42).iloc[0]
                samples.append(SampleJob(
                    job_id=int(row["job_id"]),
                    description_en=_safe_str(row["description_en"]),
                    description_ur=_safe_str(row["description_ur"]),
                    category=_safe_str(row["category"]),
                    broad_category=cat,
                ))
        return samples
    except Exception as e:
        logger.error(f"Sample jobs error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/metrics", response_model=ModelMetrics)
def get_metrics_endpoint():
    m = fetch_metrics()
    if not m:
        raise HTTPException(status_code=503, detail="Metrics not available yet. Model may still be training.")
    return ModelMetrics(**m)


@app.post("/api/download-report")
def download_report(req: ReportRequest):
    try:
        pdf_bytes = generate_pdf_report(req.analysis, req.description_en, req.description_ur)
        return Response(
            content=pdf_bytes,
            media_type="application/pdf",
            headers={"Content-Disposition": "attachment; filename=job_analysis_report.pdf"},
        )
    except Exception as e:
        logger.error(f"PDF error: {e}")
        raise HTTPException(status_code=500, detail=f"PDF generation failed: {str(e)}")


@app.get("/api/categories", response_model=List[CategoryInfo])
def get_categories():
    return [
        CategoryInfo(name=cat, must_have=p["must_have"], nice_to_have=p["nice_to_have"])
        for cat, p in IDEAL_PROFILE.items()
    ]
