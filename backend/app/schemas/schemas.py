from pydantic import BaseModel, Field
from datetime import datetime

# ================= USER SCHEMAS =================

# Base attributes shared by all User schemas
class UserBase(BaseModel):
    email: str
    full_name: str = Field(..., min_length=2, max_length=100)

# Schema used when a user signs up (incoming request)
class UserCreate(UserBase):
    password: str = Field(..., min_length=8, description="Password must be at least 8 characters long")

# Schema used to return user information safely (outgoing response - NO password hashes!)
class UserResponse(UserBase):
    id: int
    created_at: datetime

    # Tells Pydantic to read SQLAlchemy ORM models automatically
    class Config:
        from_attributes = True


# ================= AUTHENTICATION SCHEMAS =================

# Schema used when a user logs in (incoming request)
class UserLogin(BaseModel):
    email: str
    password: str

# Schema returned on successful login (contains JWT token)
class Token(BaseModel):
    access_token: str
    token_type: str

# Schema representing the raw data stored inside the JWT token
class TokenData(BaseModel):
    user_id: int | None = None


# ================= SCAN SCHEMAS =================

# Schema used when a user submits a URL to scan (incoming request)
class ScanCreate(BaseModel):
    url: str

# Schema returned with the full scan results (outgoing response)
class ScanResponse(BaseModel):
    id: int
    url: str
    normalized_url: str
    verdict: str # "safe" or "malicious"
    confidence_score: float
    reasoning: str # Plain-text explanation
    scanned_at: datetime

    class Config:
        from_attributes = True