"""PDF report generator — no emojis, safe Urdu handling."""
import io, re
from typing import Dict, Any
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import cm
from reportlab.lib import colors
from reportlab.platypus import (SimpleDocTemplate, Paragraph, Spacer,
                                 Table, TableStyle, HRFlowable)
from reportlab.lib.enums import TA_CENTER


def _safe(text: str) -> str:
    return re.sub(r'[^\x00-\x7F\u00C0-\u024F]', '', str(text)).strip()


def _p(text, style):
    try:    return Paragraph(text, style)
    except: return Paragraph(_safe(text), style)


def generate_pdf_report(analysis: Dict[str, Any], description_en: str, description_ur: str) -> bytes:
    buf = io.BytesIO()
    doc = SimpleDocTemplate(buf, pagesize=A4,
                             rightMargin=2*cm, leftMargin=2*cm,
                             topMargin=2*cm, bottomMargin=2*cm)
    styles = getSampleStyleSheet()
    T = ParagraphStyle("T", parent=styles["Title"], fontSize=20,
                       textColor=colors.HexColor("#1e40af"), spaceAfter=4, alignment=TA_CENTER)
    S = ParagraphStyle("S", parent=styles["Normal"], fontSize=10,
                       textColor=colors.HexColor("#6b7280"), alignment=TA_CENTER, spaceAfter=16)
    H = ParagraphStyle("H", parent=styles["Heading2"], fontSize=12,
                       textColor=colors.HexColor("#1e3a8a"), spaceBefore=12, spaceAfter=5)
    B = ParagraphStyle("B", parent=styles["Normal"], fontSize=10,
                       textColor=colors.HexColor("#374151"), spaceAfter=3, leading=15)
    W = ParagraphStyle("W", parent=styles["Normal"], fontSize=9,
                       textColor=colors.HexColor("#b91c1c"), spaceAfter=2)
    N = ParagraphStyle("N", parent=styles["Normal"], fontSize=9,
                       textColor=colors.HexColor("#d97706"), spaceAfter=2)
    R = ParagraphStyle("R", parent=styles["Normal"], fontSize=10,
                       textColor=colors.HexColor("#064e3b"), spaceAfter=4, leading=14)
    F = ParagraphStyle("F", parent=styles["Normal"], fontSize=8,
                       textColor=colors.HexColor("#9ca3af"), alignment=TA_CENTER)

    story = []
    story.append(_p("Bilingual Job Description Analyzer", T))
    story.append(_p("ML Semester Project — Analysis Report", S))
    story.append(HRFlowable(width="100%", thickness=2, color=colors.HexColor("#3b82f6")))
    story.append(Spacer(1, 0.3*cm))

    cat  = analysis.get("predicted_category", "Unknown")
    conf = analysis.get("confidence", 0.0)
    tbl  = Table([["Predicted Category", cat], ["Confidence Score", f"{conf:.1%}"]],
                  colWidths=[5*cm, 11*cm])
    tbl.setStyle(TableStyle([
        ("BACKGROUND", (0,0), (0,-1), colors.HexColor("#dbeafe")),
        ("TEXTCOLOR",  (0,0), (0,-1), colors.HexColor("#1e40af")),
        ("FONTNAME",   (0,0), (-1,-1), "Helvetica-Bold"),
        ("FONTSIZE",   (0,0), (-1,-1), 10),
        ("GRID",       (0,0), (-1,-1), 0.5, colors.HexColor("#e5e7eb")),
        ("PADDING",    (0,0), (-1,-1), 7),
    ]))
    story += [tbl, Spacer(1, 0.3*cm)]

    story.append(_p("Input Job Description", H))
    if description_en.strip():
        story.append(_p("<b>English:</b>", B))
        story.append(_p(_safe(description_en[:600]) + ("..." if len(description_en)>600 else ""), B))
    if description_ur.strip():
        story.append(_p("<b>Urdu content provided</b> (see app for full Urdu text).", B))

    story.append(HRFlowable(width="100%", thickness=0.5, color=colors.HexColor("#e5e7eb")))
    story.append(_p("Detected Skills", H))
    en_skills = analysis.get("english_skills", [])
    story.append(_p("English Skills: " + (" | ".join(en_skills) if en_skills else "None detected."), B))

    story.append(HRFlowable(width="100%", thickness=0.5, color=colors.HexColor("#e5e7eb")))
    story.append(_p("Skill Gap Analysis", H))
    missing_must = analysis.get("missing_must_have", [])
    if missing_must:
        story.append(_p("Missing Must-Have Skills:", B))
        for s in missing_must: story.append(_p(f"  - {s}", W))
    else:
        story.append(_p("All must-have skills are present.", B))

    missing_nice = analysis.get("missing_nice_to_have", [])
    if missing_nice:
        story.append(_p("Missing Nice-to-Have Skills:", B))
        for s in missing_nice: story.append(_p(f"  - {s}", N))
    else:
        story.append(_p("All nice-to-have skills are present.", B))

    story.append(HRFlowable(width="100%", thickness=0.5, color=colors.HexColor("#e5e7eb")))
    story.append(_p("Career Recommendations", H))
    for i, rec in enumerate(analysis.get("recommendations", []), 1):
        story.append(_p(f"{i}. {_safe(rec)}", R))

    story.append(HRFlowable(width="100%", thickness=0.5, color=colors.HexColor("#e5e7eb")))
    story.append(_p("Agentic AI Reasoning Steps", H))
    for step in analysis.get("agent_reasoning_steps", []):
        story.append(_p(f"<b>Step {step['step']}: {step['title']}</b>", B))
        story.append(_p(_safe(step["detail"]), B))

    story += [Spacer(1, 0.6*cm),
              HRFlowable(width="100%", thickness=1, color=colors.HexColor("#3b82f6")),
              Spacer(1, 0.2*cm),
              _p("Bilingual Job Description Analyzer | ML Semester Project | mBERT + ANN + Agentic AI", F)]
    doc.build(story)
    return buf.getvalue()
