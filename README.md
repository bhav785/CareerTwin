# CareerTwin – AI Career Preparation Assistant

CareerTwin is an AI-powered platform that helps developers prepare for job applications by automatically generating optimized resumes, practice assessments, and interview simulations using their GitHub projects and a job description.

Instead of manually tailoring resumes, preparing coding assessments, and practicing interviews, CareerTwin automates the entire workflow using AI.

---

# Features

## 1. GitHub-Based Resume Generation

CareerTwin analyzes a developer’s GitHub repositories and automatically generates a professional ATS-friendly resume.

It extracts:

* project descriptions
* technologies used
* README context
* repository metadata

The system then selects the **top projects relevant to the job description** and generates strong impact-driven bullet points.

Output:

* Overleaf-style LaTeX resume
* downloadable PDF
* ATS-optimized formatting

---

## 2. Job Description Matching

The platform analyzes the job description to identify important skills and technologies.

Using embedding similarity, it ranks GitHub repositories based on relevance to the job description.

This ensures the resume highlights **the most relevant projects for the specific role**.

---

## 3. Resume Analysis and Feedback

Missing skills for the job description as well as the ATS score is given. 

AI also generates suggestions and guidance on the type of projects to be done additionally to improve possibilities of getting accepted.

---

## 4. Dynamic Online Assessment (OA) Generation

CareerTwin can generate **practice coding assessments tailored to the company and job description**.

Based on required skills, the system dynamically creates coding problems

The difficulty level adjusts according to the role and performance .

Example generated assessments include:

* data structures and algorithms
* backend system design
* database optimization

This allows candidates to practice assessments.

---

## 5. AI Interview Simulation

CareerTwin includes an **AI-powered mock interview system** built using Convai.

Users can practice technical interviews with an interactive AI interviewer.

Capabilities include:

* behavioral interview questions
* technical discussion based on projects
* Resume+JD tailored interview simulation
* real-time follow-up questions

The AI interviewer adapts dynamically based on candidate responses.

This helps users simulate realistic interview scenarios.

---

# Tech Stack

### Backend

* Python
* FastAPI

### AI Models

* Groq LLM API
* SentenceTransformers for project ranking

### Resume Generation

* LaTeX
* MiKTeX

### Interview Simulation

* Convai

### Data Sources

* GitHub API

---

# System Architecture

```
User Inputs
    ↓
GitHub Repositories + Job Description
    ↓
GitHub Parser
    ↓
Project Ranking (Embeddings)
    ↓
Top Relevant Projects
    ↓
LLM Resume Bullet Generation
    ↓
LaTeX Resume Generator
    ↓
PDF Resume
```


```
Job Description
      ↓
Skill Extraction
      ↓
Dynamic OA Generator
```

```
User Projects
      ↓
Interview Question Generator
      ↓
Convai AI Interview Simulation
```

---

# Installation

Clone the repository.

```bash
git clone https://github.com/yourusername/careertwin.git
cd careertwin
```

Create a virtual environment.

```bash
python -m venv venv
```

Activate it.

```bash
venv\Scripts\activate
```

Install dependencies.

```bash
pip install -r requirements.txt
```

---

# Environment Variables

Create a `.env` file.

```
GROQ_API_KEY=your_groq_api_key
GITHUB_TOKEN=your_github_token
CONVAI_API_KEY=your_convai_api_key
```

---

# Running the Backend

Start the FastAPI server.

```bash
uvicorn backend.main:app --reload
```

API documentation will be available at:

```
http://127.0.0.1:8000/docs
```

---


