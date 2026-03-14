import re
from backend.skill_database import TECH_SKILLS
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

def extract_resume_skills(resume_text):

    resume_text = resume_text.lower()

    found_skills = []

    for skill in TECH_SKILLS:
        pattern = r"\b" + re.escape(skill) + r"\b"
        if re.search(pattern, resume_text):
            found_skills.append(skill)

    return list(set(found_skills))

def compute_similarity(text1, text2):

    vectorizer = TfidfVectorizer()

    tfidf = vectorizer.fit_transform([text1, text2])

    similarity = cosine_similarity(tfidf[0:1], tfidf[1:2])

    return float(similarity[0][0])

def skill_match_score(resume_skills, jd_skills):

    if not jd_skills:
        return 0

    matched = set(resume_skills) & set(jd_skills)

    score = (len(matched) / len(jd_skills)) * 100

    return score

def keyword_match_score(resume_text, jd_text):

    similarity = compute_similarity(resume_text, jd_text)

    return similarity * 100

def project_relevance_score(projects, jd_text):

    if not projects:
        return 0

    scores = []

    for project in projects:

        description = project.get("description", "")

        similarity = compute_similarity(description, jd_text)

        scores.append(similarity)

    avg_score = sum(scores) / len(scores)

    return avg_score * 100

def keyword_density_score(resume_text, jd_skills):

    resume_text = resume_text.lower()

    count = 0

    for skill in jd_skills:
        count += resume_text.count(skill.lower())

    density = count / (len(resume_text.split()) + 1)

    score = min(density * 500, 100)

    return score

def structure_score(resume_text):

    sections = ["education", "experience", "projects", "skills"]

    resume_text = resume_text.lower()

    found = 0

    for section in sections:
        if section in resume_text:
            found += 1

    return (found / len(sections)) * 100

def calculate_final_ats(
    resume_text,
    jd_text,
    resume_skills,
    jd_skills,
    projects
):

    skill_score = skill_match_score(resume_skills, jd_skills)

    keyword_score = keyword_match_score(resume_text, jd_text)

    project_score = project_relevance_score(projects, jd_text)

    density_score = keyword_density_score(resume_text, jd_skills)

    structure = structure_score(resume_text)

    final_score = (
        0.40 * skill_score +
        0.25 * keyword_score +
        0.20 * project_score +
        0.10 * density_score +
        0.05 * structure
    )

    return round(final_score, 2)