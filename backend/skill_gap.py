def find_skill_gaps(resume_skills, jd_skills):

    # Convert JD skills string → list if needed
    if isinstance(jd_skills, str):
        jd_skills = [skill.strip() for skill in jd_skills.split(",")]

    resume_skills = [s.lower() for s in resume_skills]
    jd_skills = [s.lower() for s in jd_skills]

    missing = list(set(jd_skills) - set(resume_skills))

    return missing