"""Agentic AI reasoning layer — generates reasoning steps and recommendations."""
from typing import List, Dict, Any

IDEAL_PROFILE = {
    "IT": {
        "must_have": ["python", "sql", "data analysis"],
        "nice_to_have": ["machine learning", "web development", "full-stack development"],
    },
    "Design": {
        "must_have": ["graphic design", "adobe photoshop", "adobe illustrator"],
        "nice_to_have": ["figma", "motion graphics", "branding"],
    },
    "Teaching": {
        "must_have": ["lesson planning", "classroom management"],
        "nice_to_have": ["english language teaching", "arabic language teaching"],
    },
    "Management": {
        "must_have": ["project management", "reporting"],
        "nice_to_have": ["agile", "stakeholder management", "cross-functional collaboration"],
    },
    "Other": {"must_have": [], "nice_to_have": []},
}

RECOMMENDATIONS = {
    "IT": [
        "Strengthen your Python and SQL skills through hands-on projects on GitHub.",
        "Build a data analysis or machine learning portfolio using public datasets.",
        "Learn cloud platforms such as AWS or GCP to increase your market value.",
        "Practice REST API development and integrate with frontend frameworks.",
        "Contribute to open-source projects to demonstrate real-world coding ability.",
    ],
    "Design": [
        "Master the Adobe Creative Suite, focusing on Photoshop and Illustrator.",
        "Build a Behance or Dribbble portfolio with at least five strong projects.",
        "Learn Figma for UI/UX prototyping as it is widely used in product teams.",
        "Study branding case studies and practice recreating visual identities.",
        "Explore motion graphics using After Effects to expand your design skill set.",
    ],
    "Teaching": [
        "Obtain a CELTA or TEFL certification to strengthen your teaching credentials.",
        "Develop structured lesson plans for multiple age groups and skill levels.",
        "Practice classroom management strategies through peer teaching sessions.",
        "Learn digital teaching tools such as Google Classroom, Zoom, and Kahoot.",
        "Record sample teaching sessions to build a professional demo portfolio.",
    ],
    "Management": [
        "Earn a PMP or PRINCE2 certification to validate your project management skills.",
        "Practice building project dashboards and status reports using standard templates.",
        "Learn Agile and Scrum methodologies to manage modern software projects.",
        "Improve stakeholder communication through structured presentation practice.",
        "Study resource allocation frameworks and tools such as MS Project or Asana.",
    ],
    "Other": [
        "Identify the core skills for this role and build them through targeted learning.",
        "Research relevant certifications and professional courses in your field.",
        "Build a portfolio demonstrating your most relevant experience.",
        "Network with professionals in this field through LinkedIn and industry events.",
        "Consider internships or freelance projects to build hands-on experience.",
    ],
}


def compute_gaps(category: str, skills_all: List[str]) -> Dict[str, List[str]]:
    profile = IDEAL_PROFILE.get(category, IDEAL_PROFILE["Other"])
    sl = set(s.lower() for s in skills_all)
    return {
        "missing_must_have": [s for s in profile["must_have"] if s.lower() not in sl],
        "missing_nice_to_have": [s for s in profile["nice_to_have"] if s.lower() not in sl],
    }


def generate_recommendations(category: str, missing_must: List[str], missing_nice: List[str]) -> List[str]:
    recs = []
    for skill in missing_must[:2]:
        recs.append(f"Critical skill gap: '{skill}' is a must-have for {category} roles. Prioritize acquiring this skill.")
    for skill in missing_nice[:2]:
        recs.append(f"Recommended improvement: Adding '{skill}' will strengthen your candidacy for {category} positions.")
    recs.extend(RECOMMENDATIONS.get(category, RECOMMENDATIONS["Other"])[:3])
    return recs[:7]


def run_agent(
    category: str, confidence: float,
    en_text: str, ur_text: str,
    skills_all: List[str], en_skills: List[str], ur_skills: List[str],
) -> Dict[str, Any]:

    gaps = compute_gaps(category, skills_all)
    profile = IDEAL_PROFILE.get(category, IDEAL_PROFILE["Other"])
    recs = generate_recommendations(category, gaps["missing_must_have"], gaps["missing_nice_to_have"])

    steps = [
        {
            "step": 1, "title": "Text Preprocessing", "status": "done",
            "detail": (
                f"Cleaned English text ({len(en_text)} chars) and Urdu text ({len(ur_text)} chars). "
                "Applied URL/email removal, Unicode filtering, and whitespace normalization."
            ),
        },
        {
            "step": 2, "title": "mBERT Embedding Generated", "status": "done",
            "detail": (
                "bert-base-multilingual-cased tokenized the combined bilingual text. "
                "Extracted 768-dimensional CLS token embedding capturing semantic meaning across both languages."
            ),
        },
        {
            "step": 3, "title": "ANN Classification", "status": "done",
            "detail": (
                f"MLPClassifier predicted category '{category}' with {confidence:.1%} confidence. "
                "Architecture: hidden layers (256, 128), ReLU activation, Adam optimizer."
            ),
        },
        {
            "step": 4, "title": "Skill Extraction", "status": "done",
            "detail": (
                f"Detected {len(en_skills)} English skills and {len(ur_skills)} Urdu skills. "
                f"English: {', '.join(en_skills[:5]) or 'none'}. "
                f"Urdu: {', '.join(ur_skills[:3]) or 'none'}."
            ),
        },
        {
            "step": 5, "title": "Ideal Profile Comparison", "status": "done",
            "detail": (
                f"For category '{category}', required must-have: {profile['must_have']}. "
                f"Missing must-have: {gaps['missing_must_have']}. "
                f"Missing nice-to-have: {gaps['missing_nice_to_have']}."
            ),
        },
        {
            "step": 6, "title": "Recommendations Generated", "status": "done",
            "detail": (
                f"Generated {len(recs)} career recommendations based on skill gaps "
                f"and the ideal profile for {category}."
            ),
        },
    ]

    return {
        "missing_must_have": gaps["missing_must_have"],
        "missing_nice_to_have": gaps["missing_nice_to_have"],
        "recommendations": recs,
        "agent_reasoning_steps": steps,
    }
