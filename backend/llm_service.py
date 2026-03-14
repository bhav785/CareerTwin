from groq import Groq
import os
from dotenv import load_dotenv
import re
load_dotenv()

def clean_bullets(text):

    lines = text.split("\n")
    cleaned = []

    for line in lines:
        line = line.strip()

        if not line:
            continue

        # remove numbering
        line = re.sub(r'^\d+\.\s*', '', line)

        # remove markdown bold
        line = line.replace("**", "")

        # remove weird bullet markers
        line = re.sub(r'^[–\-*]+\s*', '', line)

        # remove intro sentences
        if "here are" in line.lower():
            continue

        cleaned.append(line)

    return cleaned

def generate_project_bullets(repo_data):
    client = Groq(
    api_key=os.getenv('GROQ_API_KEY')
)

    prompt = f"""
You are an expert resume writer.

Convert the following GitHub project into strong resume bullet points.

Rules:
- Use action verbs
- Mention technologies
- Focus on impact
- Write 3 bullet points


Project description:
{repo_data['description']}

Languages:
{repo_data['languages']}

README:
{repo_data['readme'][:4000]}

Do not give any explanation, only return the bullet points as a list.

"""

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[
            {"role": "user", "content": prompt}
        ]
    )

    raw = response.choices[0].message.content
    return clean_bullets(raw)