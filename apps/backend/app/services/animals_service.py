from fastapi import HTTPException

from app.models.animal import Animal, AnimalCreate, AnimalUpdate
from app.repositories.animals_repository import (
    create_animal,
    delete_animal,
    get_all_animals,
    get_animal_by_id,
    update_animal,
)


def get_animals():
    rows = get_all_animals()

    return [
        Animal(
            id=row[0],
            name=row[1],
            description=row[2],
            category=row[3],
        )
        for row in rows
    ]


def get_animal(animal_id: int):
    row = get_animal_by_id(animal_id)

    if row is None:
        raise HTTPException(status_code=404, detail="Animal not found")

    return Animal(
        id=row[0],
        name=row[1],
        description=row[2],
        category=row[3],
    )


def create_new_animal(animal: AnimalCreate):
    animal_id = create_animal(
        animal.name,
        animal.description,
        animal.category,
    )

    return get_animal(animal_id)


def update_existing_animal(animal_id: int, animal: AnimalUpdate):
    updated = update_animal(
        animal_id,
        animal.name,
        animal.description,
        animal.category,
    )

    if updated == 0:
        raise HTTPException(status_code=404, detail="Animal not found")

    return get_animal(animal_id)


def delete_existing_animal(animal_id: int):
    deleted = delete_animal(animal_id)

    if deleted == 0:
        raise HTTPException(status_code=404, detail="Animal not found")

    return {"message": "Animal deleted successfully"}