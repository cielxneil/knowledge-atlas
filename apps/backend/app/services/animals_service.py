
from typing import Optional

from app.models.animal import Animal, AnimalCreate, AnimalUpdate

from app.repositories.animals_repository import (
    get_all_animals,
    get_animal_by_id,
    create_animal,
    update_animal,
    delete_animal,
)


def _build_animal(row: dict) -> Animal:
    """
    Transforme une ligne provenant du repository
    en objet Animal.
    """

    return Animal(
        id=row["id"],
        name=row["name"],
        description=row.get("description"),
        category=row.get("category"),
        habitat=row.get("habitat"),
        characteristics=row.get("characteristics") or [],
    )


def get_animals() -> list[Animal]:
    """
    Retourne la liste complète des animaux.
    """

    rows = get_all_animals()

    return [_build_animal(row) for row in rows]


def get_animal(animal_id: int) -> Optional[Animal]:
    """
    Retourne un animal à partir de son identifiant.
    Retourne None si l'animal n'existe pas.
    """

    row = get_animal_by_id(animal_id)

    if row is None:
        return None

    return _build_animal(row)


def create_new_animal(data: AnimalCreate) -> Animal:
    """
    Crée un nouvel animal.
    """

    row = create_animal(
        name=data.name,
        description=data.description,
        category=data.category,
        habitat=data.habitat,
        characteristics=data.characteristics,
    )

    return _build_animal(row)


def update_existing_animal(
    animal_id: int,
    data: AnimalUpdate,
) -> Optional[Animal]:
    """
    Modifie uniquement les champs transmis.
    Retourne None si l'animal n'existe pas.
    """

    row = update_animal(
        animal_id=animal_id,
        **data.model_dump(exclude_unset=True),
    )

    if row is None:
        return None

    return _build_animal(row)


def delete_existing_animal(animal_id: int) -> bool:
    """
    Supprime un animal.
    Retourne True si supprimé, False sinon.
    """

    deleted = delete_animal(animal_id)

    return deleted > 0


# ---------------------------------------------------------------------------
# Compatibilité avec les anciens noms
# ---------------------------------------------------------------------------

def add_animal(data: AnimalCreate) -> Animal:
    return create_new_animal(data)


def edit_animal(
    animal_id: int,
    data: AnimalUpdate,
) -> Optional[Animal]:
    return update_existing_animal(animal_id, data)


def remove_animal(animal_id: int) -> bool:
    return delete_existing_animal(animal_id)
