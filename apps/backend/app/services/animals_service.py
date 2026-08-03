from app.models.animal import Animal
from app.repositories.animals_repository import (
    get_all_animals,
    get_animal_by_id,
    create_animal,
    update_animal,
    delete_animal,
)


def _build_animal(row):
    return Animal(
        id=row["id"],
        name=row["name"],
        description=row["description"],
        category=row["category"],
        habitat=row["habitat"],
        characteristics=row["characteristics"] or [],
        scientific_name=row.get("scientific_name"),
        image_url=row.get("image_url"),
    )


def get_animals():
    animals = get_all_animals()

    return [
        _build_animal(row)
        for row in animals
    ]


def get_animal(animal_id: int):
    row = get_animal_by_id(animal_id)

    if row is None:
        return None

    return _build_animal(row)


def add_animal(animal_data):
    row = create_animal(animal_data)

    return _build_animal(row)


def edit_animal(animal_id: int, animal_data):
    row = update_animal(animal_id, animal_data)

    if row is None:
        return None

    return _build_animal(row)


def remove_animal(animal_id: int):
    return delete_animal(animal_id)