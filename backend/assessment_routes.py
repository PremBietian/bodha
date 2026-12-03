
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel, Field

from database import get_db
from models import HomeworkSubmission, ConceptAssessment
from dependencies import get_current_user
from ai_service import evaluate_answer


router = APIRouter(
    prefix="/assessments",
    tags=["AI Concept Assessment"]
)


class AssessmentRequest(BaseModel):
    submission_id: int = Field(gt=0)


@router.post("/evaluate")
def evaluate_submission(
    data: AssessmentRequest,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user["role"] != "student":
        raise HTTPException(
            status_code=403,
            detail="Only students can request an assessment"
        )

    submission = db.query(HomeworkSubmission).filter(
        HomeworkSubmission.id == data.submission_id,
        HomeworkSubmission.student_id == current_user["id"]
    ).first()

    if not submission:
        raise HTTPException(
            status_code=404,
            detail="Submission not found"
        )

    existing = db.query(ConceptAssessment).filter(
        ConceptAssessment.submission_id == submission.id
    ).all()

    if existing:
        return {
            "status": "completed",
            "submission_id": submission.id,
            "assessments": [
                {
                    "concept": item.concept_name,
                    "score": item.score,
                    "reason": item.reason,
                    "misconception": item.misconception,
                    "hint": item.hint
                }
                for item in existing
            ]
        }

    task = submission.task

    result = evaluate_answer(
        question=task.question,
        student_answer=submission.answer_text,
        concepts=task.concepts.split(",")
    )

    return {
        "submission_id": submission.id,
        "assessment": result
    }


@router.get("/{submission_id}")
def get_assessment(
    submission_id: int,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    submission = db.query(HomeworkSubmission).filter(
        HomeworkSubmission.id == submission_id
    ).first()

    if not submission:
        raise HTTPException(
            status_code=404,
            detail="Submission not found"
        )

    if (
        current_user["role"] == "student"
        and submission.student_id != current_user["id"]
    ):
        raise HTTPException(
            status_code=403,
            detail="You cannot view this assessment"
        )

    if (
        current_user["role"] == "teacher"
        and submission.task.teacher_id != current_user["id"]
    ):
        raise HTTPException(
            status_code=403,
            detail="You cannot view this assessment"
        )

    assessments = db.query(ConceptAssessment).filter(
        ConceptAssessment.submission_id == submission_id
    ).all()

    return {
        "submission_id": submission_id,
        "status": "completed" if assessments else "pending",
        "assessments": [
            {
                "concept": item.concept_name,
                "score": item.score,
                "reason": item.reason,
                "misconception": item.misconception,
                "hint": item.hint
            }
            for item in assessments
        ]
    }
