from datetime import datetime
from typing import Any, Optional

from pydantic import BaseModel, Field


# ============================================================
# Entity
# ============================================================


class Entity(BaseModel):
    """
    Représente une entité générale du Knowledge Atlas.

    Une entité peut représenter :
    - un animal
    - une personne
    - un lieu
    - un concept
    - un mot
    - une langue
    - un événement
    """

    id: int

    type_id: int

    type_name: str

    name: str

    description: Optional[str] = None

    metadata: dict[str, Any] = Field(
        default_factory=dict
    )

    created_at: datetime


# ============================================================
# Entity creation
# ============================================================


class EntityCreate(BaseModel):
    """
    Données nécessaires pour créer une entité.
    """

    type_id: int

    name: str = Field(
        ...,
        min_length=1,
        max_length=200,
    )

    description: Optional[str] = None

    metadata: dict[str, Any] = Field(
        default_factory=dict
    )


# ============================================================
# Entity update
# ============================================================


class EntityUpdate(BaseModel):
    """
    Données modifiables d'une entité.
    """

    type_id: Optional[int] = None

    name: Optional[str] = Field(
        None,
        min_length=1,
        max_length=200,
    )

    description: Optional[str] = None

    metadata: Optional[dict[str, Any]] = None


# ============================================================
# Relation
# ============================================================


class Relation(BaseModel):
    """
    Représente une relation entre deux entités.

    Exemple :

        Lion --lives_in--> Savane

        Darwin --influenced_by--> Lamarck

        Word --derived_from--> Language
    """

    id: int

    source_entity_id: int

    source_entity_name: str

    relation_type: str

    target_entity_id: int

    target_entity_name: str

    metadata: dict[str, Any] = Field(
        default_factory=dict
    )

    created_at: datetime


# ============================================================
# Relation creation
# ============================================================


class RelationCreate(BaseModel):
    """
    Données nécessaires pour créer une relation.
    """

    source_entity_id: int

    relation_type: str = Field(
        ...,
        min_length=1,
        max_length=100,
    )

    target_entity_id: int

    metadata: dict[str, Any] = Field(
        default_factory=dict
    )