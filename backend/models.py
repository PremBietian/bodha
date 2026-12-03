
from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    DateTime,
    ForeignKey,
    CheckConstraint
)
from sqlalchemy.orm import relationship
from datetime import datetime, timezone

from database import Base


# TEACHER MODEL
class Teacher(Base):
    __tablename__ = "teachers"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(150), unique=True, nullable=False, index=True)
    password_hash = Column(String(255), nullable=False)

    tasks = relationship("LearningTask", back_populates="teacher")


# STUDENT MODEL
class Student(Base):
    __tablename__ = "students"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(150), unique=True, nullable=False, index=True)
    password_hash = Column(String(255), nullable=False)

    submissions = relationship(
        "HomeworkSubmission",
        back_populates="student"
    )


# LEARNING TASK MODEL
class LearningTask(Base):
    __tablename__ = "learning_tasks"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(200), nullable=False)
    subject = Column(String(100), nullable=False)
    topic = Column(String(200), nullable=False)
    question = Column(Text, nullable=False)
    concepts = Column(Text, nullable=False)
    learning_outcomes = Column(Text, nullable=True)

    teacher_id = Column(
        Integer,
        ForeignKey("teachers.id"),
        nullable=False
    )

    created_at = Column(
        DateTime,
        default=lambda: datetime.now(timezone.utc)
    )

    teacher = relationship("Teacher", back_populates="tasks")

    submissions = relationship(
        "HomeworkSubmission",
        back_populates="task"
    )


# HOMEWORK SUBMISSION MODEL
class HomeworkSubmission(Base):
    __tablename__ = "homework_submissions"

    id = Column(Integer, primary_key=True, index=True)

    answer_text = Column(Text, nullable=False)

    student_id = Column(
        Integer,
        ForeignKey("students.id"),
        nullable=False
    )

    task_id = Column(
        Integer,
        ForeignKey("learning_tasks.id"),
        nullable=False
    )

    submitted_at = Column(
        DateTime,
        default=lambda: datetime.now(timezone.utc)
    )

    student = relationship(
        "Student",
        back_populates="submissions"
    )

    task = relationship(
        "LearningTask",
        back_populates="submissions"
    )

    assessments = relationship(
        "ConceptAssessment",
        back_populates="submission"
    )


# CONCEPT ASSESSMENT MODEL
class ConceptAssessment(Base):
    __tablename__ = "concept_assessments"

    __table_args__ = (
        CheckConstraint(
            "score >= 0 AND score <= 3",
            name="check_assessment_score"
        ),
    )

    id = Column(Integer, primary_key=True, index=True)

    concept_name = Column(String(200), nullable=False)
    score = Column(Integer, nullable=False)

    reason = Column(Text, nullable=True)
    misconception = Column(Text, nullable=True)
    hint = Column(Text, nullable=True)

    submission_id = Column(
        Integer,
        ForeignKey("homework_submissions.id"),
        nullable=False
    )

    submission = relationship(
        "HomeworkSubmission",
        back_populates="assessments"
    )
