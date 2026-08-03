from typing import Optional

from pydantic import BaseModel, Field


class Animal(BaseModel):
    """
    Représente un animal enregistré dans Knowledge Atlas.

    Pour le moment, il s'agit d'une entité Animal.
    Plus tard, cette structure évoluera vers une entité générique
    (Entity) afin de gérer d'autres domaines comme les plantes,
    les insectes, les personnages historiques ou les lieux.
    """

    # Identifiant unique
    id: int

    # Nom de l'animal
    name: str

    # Description générale
    description: Optional[str] = None

    # Catégorie biologique
    category: str

    # Habitat naturel
    habitat: Optional[str] = None

    # Liste des principales caractéristiques
    characteristics: list[str] = Field(default_factory=list)


class AnimalCreate(BaseModel):
    """
    Données nécessaires pour créer un animal.
    """

    name: str = Field(..., min_length=2, max_length=100)

    description: Optional[str] = None

    category: str = Field(..., min_length=2, max_length=50)

    habitat: Optional[str] = None

    characteristics: list[str] = Field(default_factory=list)


class AnimalUpdate(BaseModel):
    """
    Données pouvant être modifiées.
    """

    name: Optional[str] = Field(None, min_length=2, max_length=100)

    description: Optional[str] = None

    category: Optional[str] = Field(None, min_length=2, max_length=50)

    habitat: Optional[str] = None

    characteristics: Optional[list[str]] = None