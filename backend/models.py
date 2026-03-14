from pydantic import BaseModel
from typing import List

class ResumeRequest(BaseModel):
    name: str
    email: str
    education: str
    achievements: List[str]
    github_repos: List[str]
    job_description: str