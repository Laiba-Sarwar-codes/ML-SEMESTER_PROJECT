"""Text preprocessing — NaN-safe, taken from working final project."""
import re
import pandas as pd


def clean_english(text) -> str:
    if text is None or (isinstance(text, float) and pd.isna(text)):
        return ""
    text = str(text).strip()
    if not text or text.lower() == "nan":
        return ""
    text = text.lower()
    text = re.sub(r'http\S+|www\.\S+', '', text)
    text = re.sub(r'\S+@\S+', '', text)
    text = re.sub(r'[^\w\s\u0600-\u06FF]', ' ', text)
    return re.sub(r'\s+', ' ', text).strip()


def clean_urdu(text) -> str:
    if text is None or (isinstance(text, float) and pd.isna(text)):
        return ""
    text = str(text).strip()
    if not text or text.lower() == "nan":
        return ""
    text = re.sub(r'http\S+|www\.\S+', '', text)
    text = re.sub(r'\S+@\S+', '', text)
    text = re.sub(r'[^\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF\s\w]', ' ', text)
    return re.sub(r'\s+', ' ', text).strip()


def combine_texts(en_text, ur_text) -> str:
    parts = [p for p in [clean_english(en_text), clean_urdu(ur_text)] if p]
    return " ".join(parts)
