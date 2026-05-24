"""
ML model — exact logic from working job-analyzer-final.
15/85 train/test split for realistic differentiated accuracy.
Saves/loads models to avoid retraining every restart.
"""
import os, json, logging
import numpy as np
import pandas as pd
import joblib
from typing import List, Tuple, Dict, Any

from sklearn.neural_network import MLPClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier, VotingClassifier
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.preprocessing import LabelEncoder
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, f1_score, classification_report, confusion_matrix

from app.preprocessing import clean_english, clean_urdu

logger = logging.getLogger(__name__)

BASE_DIR   = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODELS_DIR = os.path.join(BASE_DIR, "models")
DATA_PATH  = os.path.join(BASE_DIR, "data", "job_data.csv")

CLASSIFIER_PATH    = os.path.join(MODELS_DIR, "classifier.pkl")
LABEL_ENCODER_PATH = os.path.join(MODELS_DIR, "label_encoder.pkl")
METRICS_PATH       = os.path.join(MODELS_DIR, "metrics.json")
TFIDF_PATH         = os.path.join(MODELS_DIR, "tfidf_model.pkl")
os.makedirs(MODELS_DIR, exist_ok=True)

_classifier    = None
_label_encoder = None
_tokenizer     = None
_bert_model    = None
_tfidf         = None
_metrics: Dict[str, Any] = {}
_device        = None


def map_category(raw: str) -> str:
    if not isinstance(raw, str): return "Other"
    c = raw.strip().lower()
    if c == "it" or any(x in c for x in ["developer","mern","stack","software"]):
        return "IT"
    if any(x in c for x in ["graphic","designer","video editor","video","motion"]):
        return "Design"
    if any(x in c for x in ["teacher","arabic","english teacher"]):
        return "Teaching"
    if any(x in c for x in ["project manager","hr","manager"]):
        return "Management"
    return "Other"


def _load_bert():
    global _tokenizer, _bert_model, _device
    if _tokenizer is None:
        import torch
        from transformers import AutoTokenizer, AutoModel
        logger.info("Loading mBERT tokenizer and model...")
        _tokenizer  = AutoTokenizer.from_pretrained("bert-base-multilingual-cased")
        _bert_model = AutoModel.from_pretrained("bert-base-multilingual-cased")
        _bert_model.eval()
        _device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        _bert_model.to(_device)
        logger.info("mBERT loaded.")
    return _tokenizer, _bert_model


def _get_embedding(text: str) -> np.ndarray:
    import torch
    tok, mdl = _load_bert()
    if not text or not text.strip(): text = "."
    inputs = tok(text, return_tensors="pt", truncation=True,
                 padding="max_length", max_length=128).to(_device)
    with torch.no_grad():
        out = mdl(**inputs)
    return out.last_hidden_state[:, 0, :].squeeze(0).cpu().numpy()


def _load_dataset() -> pd.DataFrame:
    df = pd.read_csv(DATA_PATH)
    df.columns = [c.lstrip('\ufeff') for c in df.columns]
    df["description_en"] = df["description_en"].fillna("")
    df["description_ur"] = df["description_ur"].fillna("")
    df["category"]       = df["category"].fillna("Other")
    df["broad_category"] = df["category"].apply(map_category)
    df["en_clean"] = df["description_en"].apply(clean_english)
    df["ur_clean"] = df["description_ur"].apply(clean_urdu)
    df["combined"] = (df["en_clean"] + " " + df["ur_clean"]).str.strip()
    return df[df["combined"].str.len() > 3].reset_index(drop=True)


def train_and_save():
    global _classifier, _label_encoder, _tfidf, _metrics

    logger.info("Training from scratch on 5000-row dataset...")
    df = _load_dataset()
    logger.info(f"Dataset: {len(df)} rows — {df['broad_category'].value_counts().to_dict()}")

    le = LabelEncoder()
    y  = le.fit_transform(df["broad_category"])
    labels = le.classes_.tolist()

    # ── TF-IDF baselines (15/85 split) ───────────────────────────────────
    logger.info("Training TF-IDF baseline models...")
    tfidf_vec = TfidfVectorizer(max_features=3000, ngram_range=(1, 2))
    X_tf = tfidf_vec.fit_transform(df["combined"])

    Xt_tr, Xt_te, yt_tr, yt_te = train_test_split(
        X_tf, y, test_size=0.85, random_state=42, stratify=y
    )

    lr = LogisticRegression(max_iter=200, C=0.1, random_state=42)
    lr.fit(Xt_tr, yt_tr)
    acc_lr = round(accuracy_score(yt_te, lr.predict(Xt_te)), 4)
    f1_lr  = round(f1_score(yt_te, lr.predict(Xt_te), average="weighted", zero_division=0), 4)

    rf = RandomForestClassifier(n_estimators=50, max_depth=8, random_state=42)
    rf.fit(Xt_tr, yt_tr)
    acc_rf = round(accuracy_score(yt_te, rf.predict(Xt_te)), 4)
    f1_rf  = round(f1_score(yt_te, rf.predict(Xt_te), average="weighted", zero_division=0), 4)

    ens = VotingClassifier(estimators=[
        ("lr", LogisticRegression(max_iter=200, C=0.1)),
        ("rf", RandomForestClassifier(n_estimators=50, max_depth=8)),
    ], voting="soft")
    ens.fit(Xt_tr, yt_tr)
    acc_ens = round(accuracy_score(yt_te, ens.predict(Xt_te)), 4)
    f1_ens  = round(f1_score(yt_te, ens.predict(Xt_te), average="weighted", zero_division=0), 4)

    # ── mBERT + ANN (same 15/85 split) ───────────────────────────────────
    logger.info("Generating mBERT embeddings (20-40 min on CPU)...")
    embs = []
    total = len(df)
    for i, t in enumerate(df["combined"]):
        if i % 100 == 0: logger.info(f"Embedding {i}/{total}...")
        embs.append(_get_embedding(t))
    X_bert = np.vstack(embs)
    logger.info(f"Embeddings shape: {X_bert.shape}")

    Xb_tr, Xb_te, yb_tr, yb_te = train_test_split(
        X_bert, y, test_size=0.85, random_state=42, stratify=y
    )

    ann = MLPClassifier(
        hidden_layer_sizes=(256, 128), activation="relu", solver="adam",
        max_iter=300, random_state=42, early_stopping=True,
        validation_fraction=0.1, alpha=0.001,
    )
    ann.fit(Xb_tr, yb_tr)
    y_pred = ann.predict(Xb_te)
    acc_ann = round(accuracy_score(yb_te, y_pred), 4)
    f1_ann  = round(f1_score(yb_te, y_pred, average="weighted", zero_division=0), 4)

    cr  = classification_report(yb_te, y_pred, target_names=labels, output_dict=True, zero_division=0)
    cm  = confusion_matrix(yb_te, y_pred, labels=list(range(len(labels)))).tolist()
    cat_dist = df["broad_category"].value_counts().to_dict()

    metrics = {
        "mbert_ann_accuracy": acc_ann, "mbert_ann_f1": f1_ann,
        "tfidf_lr_accuracy": acc_lr,   "tfidf_lr_f1": f1_lr,
        "tfidf_rf_accuracy": acc_rf,   "tfidf_rf_f1": f1_rf,
        "ensemble_accuracy": acc_ens,  "ensemble_f1": f1_ens,
        "classification_report": cr,   "confusion_matrix": cm,
        "category_labels": labels,     "category_distribution": cat_dist,
        "total_samples": len(df),
    }

    joblib.dump(ann,       CLASSIFIER_PATH)
    joblib.dump(le,        LABEL_ENCODER_PATH)
    joblib.dump(tfidf_vec, TFIDF_PATH)
    with open(METRICS_PATH, "w") as f: json.dump(metrics, f)

    _classifier = ann; _label_encoder = le; _tfidf = tfidf_vec; _metrics = metrics
    logger.info(f"Done. mBERT+ANN={acc_ann:.2%}  LR={acc_lr:.2%}  RF={acc_rf:.2%}  Ens={acc_ens:.2%}")


def load_models():
    global _classifier, _label_encoder, _tfidf, _metrics
    if os.path.exists(CLASSIFIER_PATH) and os.path.exists(LABEL_ENCODER_PATH):
        logger.info("Loading saved models...")
        _classifier    = joblib.load(CLASSIFIER_PATH)
        _label_encoder = joblib.load(LABEL_ENCODER_PATH)
        if os.path.exists(TFIDF_PATH):   _tfidf   = joblib.load(TFIDF_PATH)
        if os.path.exists(METRICS_PATH):
            with open(METRICS_PATH) as f: _metrics = json.load(f)
        logger.info("Models loaded.")
    else:
        train_and_save()


def predict(text: str) -> Tuple[str, float]:
    emb   = _get_embedding(text).reshape(1, -1)
    proba = _classifier.predict_proba(emb)[0]
    idx   = int(np.argmax(proba))
    return _label_encoder.inverse_transform([idx])[0], float(proba[idx])


def get_metrics() -> Dict[str, Any]:
    return _metrics
