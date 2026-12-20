from typing import Optional

from pydantic import BaseModel, Field, field_validator


class EntityType(BaseModel):
    """Représente un type d'entité du Knowledge Atlas."""

    id: int
    name: str
    description: Optional[str] = None


class EntityTypeCreate(BaseModel):
    """Données nécessaires pour créer un type d'entité."""

    name: str = Field(..., min_length=1)
    description: Optional[str] = None

    @field_validator("name")
    @classmethod
    def validate_name(cls, value: str) -> str:
        value = value.strip()

        if not value:
            raise ValueError("Entity type name cannot be empty")

        return value


class EntityTypeUpdate(BaseModel):
    """Données modifiables d'un type d'entité."""

    name: Optional[str] = None
    description: Optional[str] = None

    @field_validator("name")
    @classmethod
    def validate_name(cls, value: Optional[str]) -> Optional[str]:
        if value is None:
            raise ValueError("Entity type name cannot be null")

        value = value.strip()

        if not value:
            raise ValueError("Entity type name cannot be empty")

        return value
