from datetime import datetime
from pydantic import BaseModel, Field


class User(BaseModel):
    """
    Utilisateur retourné par l'API.
    """

    id: int
    email: str
    created_at: datetime


class UserCreate(BaseModel):
    """
    Données nécessaires pour créer un utilisateur.
    """

    email: str = Field(
        ...,
        min_length=5,
        max_length=255,
    )

    password: str = Field(
        ...,
        min_length=8,
        max_length=128,
    )


class UserLogin(BaseModel):
    """
    Données nécessaires pour se connecter.
    """

    email: str = Field(
        ...,
        min_length=5,
        max_length=255,
    )

    password: str = Field(
        ...,
        min_length=8,
        max_length=128,
    )


class Token(BaseModel):
    """
    Réponse retournée après authentification.
    """

    access_token: str
    token_type: str = "bearer"
