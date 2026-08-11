from datetime import datetime

from pydantic import BaseModel, EmailStr, Field


# ============================================================
# User response
# ============================================================

class User(BaseModel):
    id: int
    email: EmailStr
    created_at: datetime


# ============================================================
# User registration
# ============================================================

class UserCreate(BaseModel):
    email: EmailStr
    password: str = Field(
        min_length=8,
        max_length=128,
    )


# ============================================================
# User login
# ============================================================

class UserLogin(BaseModel):
    email: EmailStr
    password: str = Field(
        min_length=8,
        max_length=128,
    )


# ============================================================
# Authentication token
# ============================================================

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"