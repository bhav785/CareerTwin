import os
import subprocess
from datetime import datetime
from jinja2 import Environment, FileSystemLoader


def generate_resume(data, projects, project_bullets):

    os.makedirs("resumes", exist_ok=True)

    formatted_projects = []

    for project, bullets in zip(projects, project_bullets):

        # convert languages dict → readable tech stack
        languages = project.get("languages", {})
        if isinstance(languages, dict):
            tech_stack = ", ".join(languages.keys())
        else:
            tech_stack = str(languages)

        formatted_projects.append({
            "name": project.get("name", "GitHub Project"),
            "tech_stack": tech_stack,
            "bullets": bullets
        })

    # Load LaTeX template
    env = Environment(loader=FileSystemLoader("backend/templates"))
    template = env.get_template("resume.tex")

    tex_content = template.render(
        name=data.name,
        email=data.email,
        education=data.education,
        achievements=data.achievements,
        projects=formatted_projects
    )

    filename = f"resume_{datetime.now().strftime('%Y%m%d_%H%M%S')}"

    tex_path = f"resumes/{filename}.tex"

    with open(tex_path, "w", encoding="utf-8") as f:
        f.write(tex_content)

    subprocess.run(
        [
            r"C:\Users\bhav0\AppData\Local\Programs\MiKTeX\miktex\bin\x64\pdflatex.exe",
            "-interaction=nonstopmode",
            "-output-directory=resumes",
            tex_path
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL
    )

    return f"resumes/{filename}.pdf"