"""Skill extraction — expanded for 5000-row dataset."""
import re
from typing import List

ENGLISH_SKILLS = [
    "python","javascript","java","c++","c#","php","typescript","dart","kotlin",
    "mern stack","react","node.js","express.js","next.js","redux","laravel","flutter",
    "mongodb","sql","graphql","rest apis","firebase","git","docker","aws","ci/cd",
    "machine learning","scikit-learn","tableau","power bi","microsoft excel",
    "data analysis","data cleaning","etl","full-stack development","web development",
    "graphic design","adobe photoshop","adobe illustrator","adobe premiere pro",
    "after effects","capcut","canva","figma","ui design","ux research",
    "prototyping","motion graphics","video editing","branding","visual identity","ui/ux",
    "google ads","meta ads","seo","google analytics","campaign management",
    "email marketing","a/b testing","performance marketing","content creation","marketing",
    "recruitment","payroll","performance management","labour law","hrms",
    "onboarding","talent acquisition","linkedin sourcing",
    "project management","agile","stakeholder management","budgeting",
    "reporting","risk management","trello","asana","vendor management",
    "quality control","cross-functional collaboration","resource management",
    "supply chain management","logistics",
    "english language teaching","arabic language teaching","lesson planning",
    "classroom management","corporate communication","public relations",
    "community management","business development","sales","ethical ai",
    "global operations","quality assurance",
]

ENGLISH_ALIASES = {
    "mern": "mern stack",
    "react.js": "react","reactjs": "react",
    "nodejs": "node.js","node js": "node.js",
    "nextjs": "next.js","next js": "next.js",
    "excel": "microsoft excel","ms excel": "microsoft excel",
    "powerbi": "power bi","power-bi": "power bi",
    "premiere pro": "adobe premiere pro","premiere": "adobe premiere pro",
    "adobe premiere": "adobe premiere pro",
    "after-effects": "after effects",
    "ai/ml": "machine learning","ai ml": "machine learning",
    "agile/scrum": "agile","agile scrum": "agile",
    "rest api": "rest apis",
    "full stack developer": "full-stack development",
    "full stack development": "full-stack development",
    "fullstack": "full-stack development",
}

URDU_SKILLS = [
    "مرن اسٹیک","mern اسٹیک","فل اسٹیک","لاراول","پی ایچ پی",
    "پروگرامنگ","سافٹ ویئر ڈیویلپمنٹ","ویب ڈیویلپمنٹ",
    "گرافک ڈیزائن","ویڈیو ایڈیٹنگ","موشن گرافکس","اشتھاراتی تخلیقات",
    "انگریزی ٹیچر","عربی کے استاد","تدریس","سبق کی منصوبہ بندی",
    "کمیونیکیشن","مضبوط کمیونیکیشن","کلاس روم مینجمنٹ",
    "پراجیکٹ مینجمنٹ","ڈیٹا انٹری","معیار کی جانچ",
    "بھرتی","تنخواہ","ایچ آر","ڈیجیٹل مارکیٹنگ","سوشل میڈیا",
]


def extract_english_skills(text: str) -> List[str]:
    if not text or not isinstance(text, str):
        return []
    tl = text.lower()
    found = set()
    for alias, canon in sorted(ENGLISH_ALIASES.items(), key=lambda x: -len(x[0])):
        if re.search(r'\b' + re.escape(alias) + r'\b', tl):
            found.add(canon)
            tl = re.sub(r'\b' + re.escape(alias) + r'\b', '', tl)
    for skill in sorted(ENGLISH_SKILLS, key=len, reverse=True):
        if re.search(r'\b' + re.escape(skill) + r'\b', tl):
            found.add(skill)
    return sorted(found)


def extract_urdu_skills(text: str) -> List[str]:
    if not text or not isinstance(text, str):
        return []
    return sorted({sk for sk in URDU_SKILLS if sk in text})


def extract_all_skills(en_text: str, ur_text: str) -> dict:
    en = extract_english_skills(en_text)
    ur = extract_urdu_skills(ur_text)
    return {"english_skills": en, "urdu_skills": ur, "all_skills": list(set(en))}
