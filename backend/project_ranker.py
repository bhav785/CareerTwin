from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity

model = SentenceTransformer("all-MiniLM-L6-v2")


def rank_projects(projects, jd_skills):

    scores = []

    # jd_skills is a list → convert to text
    jd_text = " ".join(jd_skills)

    jd_embedding = model.encode(jd_text)

    for project in projects:

        description = project.get("description") or ""
        languages = project.get("languages") or []

        if isinstance(languages, list):
            languages_text = " ".join(languages)
        else:
            languages_text = str(languages)

        project_text = description + " " + languages_text

        project_embedding = model.encode(project_text)

        score = cosine_similarity(
            [jd_embedding],
            [project_embedding]
        )[0][0]

        scores.append((project, score))

    ranked = sorted(scores, key=lambda x: x[1], reverse=True)

    return [p[0] for p in ranked]