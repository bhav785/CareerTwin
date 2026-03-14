from groq import Groq
import os
from dotenv import load_dotenv

load_dotenv()

def extract_jd_skills(job_description):

    client = Groq(api_key=os.getenv("GROQ_API_KEY"))

    prompt = f"""
Extract the most important technical skills from this job description.

Return ONLY a comma separated list.

Job description:
{job_description}
"""

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[
            {"role": "user", "content": prompt}
        ]
    )

    skills = response.choices[0].message.content
    return skills