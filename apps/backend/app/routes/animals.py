from typing import List

from fastapi import APIRouter, Depends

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
    return get_animal(animal_id)


# ============================================================
# Protected routes
# ============================================================

@router.post(
    "/",
    response_model=Animal,
    status_code=201,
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
    return update_existing_animal(animal_id, animal)


@router.delete("/{animal_id}")
def remove_animal(
    animal_id: int,
    current_user=Depends(get_current_user),
):
    return delete_existing_animal(animal_id)