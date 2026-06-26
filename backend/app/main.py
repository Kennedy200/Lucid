from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.database import engine, Base
import app.models.models as models

# Import the new Auth Router
from app.api.auth import router as auth_router

# Automatically create tables in SQLite on server startup
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Lucid AI - Malicious URL Detection API",
    description="FastAPI backend with Machine Learning and Explainable AI (SHAP/LIME)",
    version="1.0.0"
)

# Configure CORS so your React frontend can talk to the backend securely
origins = [
    "http://localhost:5173",  # React local dev server
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],  
    allow_headers=["*"],  
)

# Register the Auth Router under the path prefix /api/v1/auth
app.include_router(auth_router, prefix="/api/v1/auth", tags=["Authentication"])

@app.get("/")
def read_root():
    return {
        "status": "online",
        "message": "Welcome to Lucid AI Malicious URL Detection API",
        "framework": "FastAPI"
    }

@app.get("/api/v1/health")
def health_check():
    return {"status": "healthy"}