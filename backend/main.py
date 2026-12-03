
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import engine, Base
import models

# Import API routers
from auth_routes import router as auth_router
from task_routes import router as task_router
from submission_routes import router as submission_router
from assessment_routes import router as assessment_router


# Create database tables
Base.metadata.create_all(bind=engine)


# Create FastAPI application
app = FastAPI(
    title="BODHA API",
    description="The Proof-of-Learning Engine",
    version="1.0.0"
)


# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Register API routers
app.include_router(auth_router)
app.include_router(task_router)
app.include_router(submission_router)
app.include_router(assessment_router)


# Home endpoint
@app.get("/")
def home():
    return {
        "message": "Welcome to BODHA API",
        "status": "running"
    }


# Health check endpoint
@app.get("/health")
def health():
    return {
        "status": "healthy",
        "database": "connected"
    }
