from datetime import datetime

from pydantic import BaseModel, EmailStr, Field


# ============================================================
# User
# ============================================================


class User(BaseModel):
    """
    Représente un utilisateur retourné par l'API.
    """

    id: int

    email: EmailStr

    created_at: datetime


# ============================================================
# User creation
# ============================================================


class UserCreate(BaseModel):
    """
    Données nécessaires à la création d'un utilisateur.
    """

    email: EmailStr

    password: str = Field(
        min_length=8,
        max_length=128,
    )


# ============================================================
# User login
# ============================================================


class UserLogin(BaseModel):
    """
    Données nécessaires à l'authentification.
    """

    email: EmailStr

    password: str = Field(
        min_length=1,
        max_length=128,
    )


# ============================================================
# JWT token
# ============================================================


class Token(BaseModel):
    """
    Réponse retournée après une authentification réussie.
    """

    access_token: str

    token_type: str