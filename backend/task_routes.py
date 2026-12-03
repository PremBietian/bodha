
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session
from typing import List

from database import get_db
from models import LearningTask
from dependencies import get_current_user

router = APIRouter(
    prefix="/tasks",
    tags=["Learning Tasks"]
)


class TaskCreate(BaseModel):
    title: str = Field(min_length=3, max_length=200)
    subject: str = Field(min_length=2, max_length=100)
    topic: str = Field(min_length=2, max_length=200)
    question: str = Field(min_length=5)
    concepts: List[str] = Field(min_length=2, max_length=3)
    learning_outcomes: str = ""


# TEACHER: Create a learning task
@router.post("/")
def create_task(
    data: TaskCreate,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user["role"] != "teacher":
        raise HTTPException(
            status_code=403,
            detail="Only teachers can create tasks"
        )

    task = LearningTask(
        title=data.title,
        subject=data.subject,
        topic=data.topic,
        question=data.question,
        concepts=",".join(data.concepts),
        learning_outcomes=data.learning_outcomes,
        teacher_id=current_user["id"]
    )

    db.add(task)
    db.commit()
    db.refresh(task)

    return {
        "message": "Task created successfully",
        "task_id": task.id,
        "title": task.title,
        "subject": task.subject,
        "topic": task.topic,
        "concepts": data.concepts,
        "teacher_id": task.teacher_id
    }


# STUDENT: View available learning tasks
@router.get("/")
def get_tasks(
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user["role"] != "student":
        raise HTTPException(
            status_code=403,
            detail="Only students can view this task list"
        )

    tasks = db.query(LearningTask).order_by(
        LearningTask.created_at.desc()
    ).all()

    return [
        {
            "task_id": task.id,
            "title": task.title,
            "subject": task.subject,
            "topic": task.topic,
            "question": task.question,
            "concepts": task.concepts.split(","),
            "learning_outcomes": task.learning_outcomes,
            "teacher_id": task.teacher_id
        }
        for task in tasks
    ]
