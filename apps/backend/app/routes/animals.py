from typing import List

from fastapi import APIRouter, Depends, HTTPException, status

from app.dependencies.auth import get_current_user
from app.models.animal import Animal, AnimalCreate, AnimalUpdate
from app.services.animals_service import (
    create_new_animal,
    delete_existing_animal,
    get_animal,
    get_animals,
    update_existing_animal,
)


router = APIRouter(
    prefix="/animals",
    tags=["Animals"],
)


# ============================================================
# Public routes
# ============================================================

@router.get("/", response_model=List[Animal])
def read_animals():
    return get_animals()


@router.get("/{animal_id}", response_model=Animal)
def read_animal(animal_id: int):
    animal = get_animal(animal_id)

    if animal is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Animal introuvable.",
        )

    return animal


# ============================================================
# Protected routes
# ============================================================

@router.post(
    "/",
    response_model=Animal,
    status_code=status.HTTP_201_CREATED,
)
def create_animal(
    animal: AnimalCreate,
    current_user=Depends(get_current_user),
):
    return create_new_animal(animal)


@router.put("/{animal_id}", response_model=Animal)
def update_animal(
    animal_id: int,
    animal: AnimalUpdate,
    current_user=Depends(get_current_user),
):
    updated_animal = update_existing_animal(
        animal_id,
        animal,
    )

    if updated_animal is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Animal introuvable.",
        )

    return updated_animal


@router.delete("/{animal_id}")
def remove_animal(
    animal_id: int,
    current_user=Depends(get_current_user),
):
    deleted = delete_existing_animal(animal_id)

    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Animal introuvable.",
        )

    return {
        "message": "Animal supprimé avec succès."
    }
