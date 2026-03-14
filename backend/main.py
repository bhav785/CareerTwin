from fastapi import FastAPI
from backend.models import ResumeRequest
from backend.github_parser import parse_github_repo
from backend.llm_service import generate_project_bullets
from backend.jd_parser import extract_jd_skills
from backend.project_ranker import rank_projects
from backend.resume_generator import generate_resume
from backend.resume_parser import extract_text_from_pdf
from backend.ats_analyzer import extract_resume_skills, calculate_final_ats
from backend.skill_gap import find_skill_gaps
from backend.ai_recommendations import generate_resume_recommendations
import os
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles


app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.mount("/resumes", StaticFiles(directory="resumes"), name="resumes")
@app.get("/")
def home():
    return {"message": "Resume Builder Backend Running"}

@app.post("/generate-resume")
def generate_resume_api(data: ResumeRequest):
    
    jd_skills = extract_jd_skills(data.job_description)

    projects = []

    for repo in data.github_repos:
        repo_data = parse_github_repo(repo)
        projects.append(repo_data)

    ranked_projects = rank_projects(projects, jd_skills)

    top_projects = ranked_projects[:3]

    project_bullets = []
    for project in top_projects:
        bullets = generate_project_bullets(project)
        project_bullets.append(bullets)

    pdf_file = generate_resume(data, top_projects, project_bullets)

    resume_text = extract_text_from_pdf(f"resumes/{pdf_file}")

    resume_skills = extract_resume_skills(resume_text)

    

    resume_skills = extract_resume_skills(resume_text)

    ats_score = calculate_final_ats(
        resume_text,
        data.job_description,
        resume_skills,
        jd_skills,
        top_projects
    )

    missing_skills = find_skill_gaps(resume_skills, jd_skills)
    ai_suggestions = generate_resume_recommendations(
    resume_skills,
    missing_skills,
    data.job_description
    )

    return {
        "resume_file": f"http://127.0.0.1:8000/resumes/{pdf_file}",
        "ats_score": ats_score,
        "resume_skills": resume_skills,
        "missing_skills": missing_skills,
        "ai_recommendations": ai_suggestions
    }