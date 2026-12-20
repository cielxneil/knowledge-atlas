from typing import List

from fastapi import APIRouter, Depends, HTTPException
from psycopg2.errors import ForeignKeyViolation, UniqueViolation

from app.dependencies.auth import get_current_user

from app.models.entity_type import (
    EntityType,
    EntityTypeCreate,
    EntityTypeUpdate,
)

from app.services.entity_types_service import (
    create_new_entity_type,
    delete_existing_entity_type,
    get_entity_type,
    get_entity_types,
    update_existing_entity_type,
)


router = APIRouter(
    prefix="/entity-types",
    tags=["Entity Types"],
)


@router.get("/", response_model=List[EntityType])
def read_entity_types():
    return get_entity_types()


@router.get("/{type_id}", response_model=EntityType)
def read_entity_type(type_id: int):
    entity_type = get_entity_type(type_id)

    if entity_type is None:
        raise HTTPException(
            status_code=404,
            detail="Entity type not found",
        )

    return entity_type


@router.post("/", response_model=EntityType, status_code=201)
def create_entity_type_route(
    data: EntityTypeCreate,
    current_user=Depends(get_current_user),
):
    try:
        return create_new_entity_type(data)
    except UniqueViolation:
        raise HTTPException(
            status_code=409,
            detail="An entity type with this name already exists",
        )


@router.put("/{type_id}", response_model=EntityType)
def update_entity_type_route(
    type_id: int,
    data: EntityTypeUpdate,
    current_user=Depends(get_current_user),
):
    try:
        entity_type = update_existing_entity_type(type_id, data)
    except UniqueViolation:
        raise HTTPException(
            status_code=409,
            detail="An entity type with this name already exists",
        )

    if entity_type is None:
        raise HTTPException(
            status_code=404,
            detail="Entity type not found",
        )

    return entity_type


@router.delete("/{type_id}")
def delete_entity_type_route(
    type_id: int,
    current_user=Depends(get_current_user),
):
    try:
        deleted = delete_existing_entity_type(type_id)
    except ForeignKeyViolation:
        raise HTTPException(
            status_code=409,
            detail="Cannot delete an entity type that is currently in use",
        )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Entity type not found",
        )

    return {"message": "Entity type deleted successfully"}
