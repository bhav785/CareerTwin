import requests
import os
from dotenv import load_dotenv

load_dotenv()
def parse_github_repo(repo_url):

    parts = repo_url.replace("https://github.com/", "").split("/")
    owner = parts[0]
    repo = parts[1]

    readme_url = f"https://api.github.com/repos/{owner}/{repo}/readme"
    lang_url = f"https://api.github.com/repos/{owner}/{repo}/languages"
    repo_url_api = f"https://api.github.com/repos/{owner}/{repo}"

    headers = {
        "Accept": "application/vnd.github.v3.raw",
        "Authorization": f"Bearer {os.getenv('GITHUB_TOKEN')}"
    }

    readme = requests.get(readme_url, headers=headers)
    languages = requests.get(lang_url)
    repo_info = requests.get(repo_url_api)

    data = {
        "name": repo_info.json().get("name", ""),
        "readme": readme.text if readme.status_code == 200 else "",
        "languages": languages.json() if languages.status_code == 200 else {},
        "description": repo_info.json().get("description", "")
    }

    return data