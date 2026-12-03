
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from database import get_db
from models import HomeworkSubmission, LearningTask
from dependencies import get_current_user

router = APIRouter(
    prefix="/submissions",
    tags=["Homework Submissions"]
)


class SubmissionCreate(BaseModel):
    task_id: int = Field(gt=0)
    answer_text: str = Field(min_length=10)


# STUDENT: Submit homework
@router.post("/")
def create_submission(
    data: SubmissionCreate,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user["role"] != "student":
        raise HTTPException(
            status_code=403,
            detail="Only students can submit homework"
        )

    task = db.query(LearningTask).filter(
        LearningTask.id == data.task_id
    ).first()

    if not task:
        raise HTTPException(
            status_code=404,
            detail="Learning task not found"
        )

    submission = HomeworkSubmission(
        answer_text=data.answer_text,
        student_id=current_user["id"],
        task_id=data.task_id
    )

    db.add(submission)
    db.commit()
    db.refresh(submission)

    return {
        "message": "Homework submitted successfully",
        "submission_id": submission.id,
        "task_id": submission.task_id,
        "student_id": submission.student_id,
        "submitted_at": submission.submitted_at
    }


# STUDENT: View own submissions
@router.get("/my")
def get_my_submissions(
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user["role"] != "student":
        raise HTTPException(
            status_code=403,
            detail="Only students can view this submission list"
        )

    submissions = db.query(HomeworkSubmission).filter(
        HomeworkSubmission.student_id == current_user["id"]
    ).order_by(
        HomeworkSubmission.submitted_at.desc()
    ).all()

    return [
        {
            "submission_id": item.id,
            "task_id": item.task_id,
            "answer_text": item.answer_text,
            "submitted_at": item.submitted_at
        }
        for item in submissions
    ]
