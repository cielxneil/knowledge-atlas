from typing import List

from fastapi import APIRouter, Depends, HTTPException
from psycopg2.errors import ForeignKeyViolation

from app.dependencies.auth import get_current_user

from app.models.entity import (
    Entity,
    EntityCreate,
    EntityUpdate,
)

from app.services.entities_service import (
    create_new_entity,
    delete_existing_entity,
    get_entity,
    get_entities,
    update_existing_entity,
)


router = APIRouter(
    prefix="/entities",
    tags=["Entities"],
)


# ============================================================
# Public routes
# ============================================================


@router.get(
    "/",
    response_model=List[Entity],
)
def read_entities():
    """
    Retourne toutes les entités.
    """

    return get_entities()


@router.get(
    "/{entity_id}",
    response_model=Entity,
)
def read_entity(
    entity_id: int,
):
    """
    Retourne une entité par son identifiant.
    """

    entity = get_entity(entity_id)

    if entity is None:
        raise HTTPException(
            status_code=404,
            detail="Entity not found",
        )

    return entity


# ============================================================
# Protected routes
# ============================================================


@router.post(
    "/",
    response_model=Entity,
    status_code=201,
)
def create_entity_route(
    entity: EntityCreate,
    current_user=Depends(get_current_user),
):
    """
    Crée une nouvelle entité.
    """

    try:
        return create_new_entity(entity)
    except ForeignKeyViolation:
        raise HTTPException(
            status_code=422,
            detail="The selected entity type does not exist",
        )


@router.put(
    "/{entity_id}",
    response_model=Entity,
)
def update_entity_route(
    entity_id: int,
    entity: EntityUpdate,
    current_user=Depends(get_current_user),
):
    """
    Met à jour une entité existante.
    """

    try:
        updated_entity = update_existing_entity(
            entity_id,
            entity,
        )
    except ForeignKeyViolation:
        raise HTTPException(
            status_code=422,
            detail="The selected entity type does not exist",
        )

    if updated_entity is None:
        raise HTTPException(
            status_code=404,
            detail="Entity not found",
        )

    return updated_entity


@router.delete(
    "/{entity_id}",
)
def delete_entity_route(
    entity_id: int,
    current_user=Depends(get_current_user),
):
    """
    Supprime une entité existante.
    """

    deleted = delete_existing_entity(entity_id)

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Entity not found",
        )

    return {
        "message": "Entity deleted successfully"
    }