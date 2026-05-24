from pydantic import BaseModel, field_validator
from typing import List, Dict, Any


class JobAnalysisRequest(BaseModel):
    description_en: str = ""
    description_ur: str = ""

    @field_validator("description_en", "description_ur", mode="before")
    @classmethod
    def coerce_none(cls, v):
        return v if v is not None else ""


class ReasoningStep(BaseModel):
    step: int
    title: str
    detail: str
    status: str


class JobAnalysisResponse(BaseModel):
    predicted_category: str
    confidence: float
    skills_detected: List[str]
    english_skills: List[str]
    urdu_skills: List[str]
    missing_must_have: List[str]
    missing_nice_to_have: List[str]
    recommendations: List[str]
    cleaned_text: str
    agent_reasoning_steps: List[ReasoningStep]


class SampleJob(BaseModel):
    job_id: int
    description_en: str
    description_ur: str
    category: str
    broad_category: str


class ModelMetrics(BaseModel):
    mbert_ann_accuracy: float
    mbert_ann_f1: float
    tfidf_lr_accuracy: float
    tfidf_lr_f1: float
    tfidf_rf_accuracy: float
    tfidf_rf_f1: float
    ensemble_accuracy: float
    ensemble_f1: float
    classification_report: Dict[str, Any]
    confusion_matrix: List[List[int]]
    category_labels: List[str]
    category_distribution: Dict[str, int]
    total_samples: int


class CategoryInfo(BaseModel):
    name: str
    must_have: List[str]
    nice_to_have: List[str]


class ReportRequest(BaseModel):
    analysis: Dict[str, Any]
    description_en: str = ""
    description_ur: str = ""
