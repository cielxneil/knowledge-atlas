
from typing import Optional

from pydantic import BaseModel, Field


class Animal(BaseModel):
    """
    Représente un animal retourné par l'API.

    Cette structure va évoluer plus tard vers une Entity
    générale pour Knowledge Atlas.
    """

    id: int

    # Nom de l'animal
    # Exemple : Lion, Shark, Elephant
    name: str

    # Description générale
    description: Optional[str] = None

    # Catégorie biologique
    # Exemple : Mammifère, Poisson, Insecte
    category: str

    # Milieu naturel
    # Exemple : Océan, Savane, Forêt tropicale
    habitat: Optional[str] = None

    # Liste des particularités
    # Exemple :
    # [
    #     "Prédateur",
    #     "Excellent nageur"
    # ]
    characteristics: list[str] = Field(default_factory=list)


class AnimalCreate(BaseModel):
    """
    Données nécessaires pour créer un animal.
    """

    name: str = Field(
        ...,
        min_length=2,
        max_length=100,
    )

    description: Optional[str] = None

    category: str = Field(
        ...,
        min_length=2,
        max_length=50,
    )

    habitat: Optional[str] = None

    characteristics: list[str] = Field(default_factory=list)


class AnimalUpdate(BaseModel):
    """
    Données modifiables lors d'une mise à jour.
    """

    name: Optional[str] = Field(
        None,
        min_length=2,
        max_length=100,
    )

    description: Optional[str] = None

    category: Optional[str] = Field(
        None,
        min_length=2,
        max_length=50,
    )

    habitat: Optional[str] = None

    characteristics: Optional[list[str]] = None
