
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from database import get_db
from models import Teacher, Student
from schemas import RegisterRequest, LoginRequest, TokenResponse
from auth import (
    hash_password,
    verify_password,
    create_access_token
)
from dependencies import get_current_user

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


@router.post("/register", response_model=TokenResponse)
def register(data: RegisterRequest, db: Session = Depends(get_db)):

    role = data.role.lower().strip()

    if role not in ["teacher", "student"]:
        raise HTTPException(
            status_code=400,
            detail="Role must be teacher or student"
        )

    email = str(data.email).lower()

    existing_teacher = db.query(Teacher).filter(
        Teacher.email == email
    ).first()

    existing_student = db.query(Student).filter(
        Student.email == email
    ).first()

    if existing_teacher or existing_student:
        raise HTTPException(
            status_code=409,
            detail="Email is already registered"
        )

    user_data = {
        "name": data.name,
        "email": email,
        "password_hash": hash_password(data.password)
    }

    if role == "teacher":
        user = Teacher(**user_data)
    else:
        user = Student(**user_data)

    db.add(user)
    db.commit()
    db.refresh(user)

    token = create_access_token({
        "sub": str(user.id),
        "role": role
    })

    return {
        "access_token": token,
        "token_type": "bearer",
        "role": role,
        "user_id": user.id,
        "name": user.name
    }


@router.post("/login", response_model=TokenResponse)
def login(data: LoginRequest, db: Session = Depends(get_db)):

    email = str(data.email).lower()

    user = db.query(Teacher).filter(
        Teacher.email == email
    ).first()

    role = "teacher"

    if not user:
        user = db.query(Student).filter(
            Student.email == email
        ).first()
        role = "student"

    if not user or not verify_password(
        data.password, user.password_hash
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )

    token = create_access_token({
        "sub": str(user.id),
        "role": role
    })

    return {
        "access_token": token,
        "token_type": "bearer",
        "role": role,
        "user_id": user.id,
        "name": user.name
    }


@router.get("/me")
def get_me(
    current_user: dict = Depends(get_current_user)
):
    return current_user
