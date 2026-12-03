# BODHA – The Proof-of-Learning Engine

**We don't catch cheaters. We find out what students know.**

BODHA is an AI-powered learning assessment platform designed to evaluate students' actual understanding of concepts rather than simply checking their homework answers.

## About the Project

Traditional homework evaluation often focuses on the final answer. BODHA aims to go further by evaluating how well students understand the concepts behind their answers.

Students can submit homework and participate in personalized learning assessments. Teachers can use assessment results to identify learning gaps and provide targeted support.

## Problem Statement

Students may submit correct answers without fully understanding the concepts involved. Traditional assessment methods do not always reveal these gaps.

BODHA aims to make learning assessment more understanding-focused, personalized, and supportive.

## Our Solution

BODHA aims to provide:

- Teacher dashboard for creating learning tasks.
- Student dashboard for viewing assignments.
- Homework submission system.
- AI-assisted concept understanding assessment.
- Concept-level scoring from 0 to 3.
- Personalized questions and learning hints.
- Teacher analytics and student progress tracking.
- Voice-based AI tutoring and visual learning support.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React, TypeScript, Vite |
| Styling | Tailwind CSS |
| Backend | Python, FastAPI |
| Database | SQLite, SQLAlchemy |
| Authentication | JWT |
| AI | Local AI model integration with Ollama (in progress) |
| Version Control | Git and GitHub |

## Project Structure

```text
BODHA/
├── backend/
│   ├── main.py
│   ├── database.py
│   ├── models.py
│   ├── auth.py
│   ├── auth_routes.py
│   ├── task_routes.py
│   ├── submission_routes.py
│   ├── assessment_routes.py
│   └── ai_service.py
│
├── src/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── layouts/
│   ├── pages/
│   ├── services/
│   └── utils/
│
├── package.json
├── README.md
└── .gitignore
```

## Run Locally

### Prerequisites

- Node.js
- Python
- Git

### 1. Clone the repository

```bash
git clone https://github.com/PremBietian/bodha.git
cd bodha
```

### 2. Start the frontend

```bash
npm install
npm run dev
```

Frontend: http://localhost:3000

### 3. Start the backend

Open another terminal:

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
```

Install backend dependencies:

```bash
pip install fastapi "uvicorn[standard]" sqlalchemy pydantic-settings python-multipart "pwdlib[argon2]" PyJWT email-validator python-dotenv
```

Start the backend:

```bash
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

Backend API: http://127.0.0.1:8000

API documentation: http://127.0.0.1:8000/docs

## Project Status

BODHA is currently under active development.

**Implemented foundations:**
- Frontend interface and dashboards.
- FastAPI backend.
- Teacher and student authentication.
- Learning task creation and viewing.
- Homework submission.
- Assessment API foundation.

**Under development:**
- Actual AI-powered concept evaluation.
- Concept-level scoring and misconception detection.
- Personalized AI questioning.
- Voice-based tutoring.
- Visual understanding of student work.
- Complete frontend-backend integration.

The current assessment service is a placeholder until the real AI model is connected. The interface should not be mistaken for a fully operational AI tutor.

## Our Team

**Team Name:** Aayudha

BODHA is developed collaboratively by a four-member team.

- Member 1 – Frontend Development
- Member 2 – Backend Development
- Member 3 – AI Assessment Engine
- Member 4 – Integration, Testing and Documentation

## Our Vision

To make education more understanding-focused by helping teachers discover what students truly know and helping students improve through personalized feedback.

---

**BODHA – The Proof-of-Learning Engine**  
*Understand learning. Improve understanding.*