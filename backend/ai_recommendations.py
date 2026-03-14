from groq import Groq
import os

client = Groq(api_key=os.getenv("GROQ_API_KEY"))


def generate_resume_recommendations(resume_skills, missing_skills, job_description):

    prompt = f"""
You are an expert ATS resume reviewer.

Analyze the candidate resume skills vs the job description.

Resume Skills:
{resume_skills}

Missing Skills:
{missing_skills}

Job Description:
{job_description}

Your task:
1. Suggest how the candidate can improve their resume to increase ATS score.
2. Suggest project ideas to demonstrate missing skills.
3. Suggest keywords the candidate should include.

Return output in this JSON format:

{{
 "resume_improvements": [],
 "project_suggestions": [],
 "keywords_to_add": []
}}
"""

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[
            {"role": "user", "content": prompt}
        ],
        temperature=0.3
    )

    return response.choices[0].message.content