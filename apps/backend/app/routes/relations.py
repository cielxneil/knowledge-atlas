from typing import List

from fastapi import APIRouter, Depends, HTTPException, status

from app.dependencies.auth import get_current_user

from app.models.entity import (
    Relation,
    RelationCreate,
)

from app.services.relations_service import (
    create_new_relation,
    delete_existing_relation,
    get_entity_relations,
    get_relation,
    get_relations,
)


router = APIRouter(
    prefix="/relations",
    tags=["Relations"],
)


# ============================================================
# Public routes
# ============================================================


@router.get(
    "/",
    response_model=List[Relation],
    status_code=status.HTTP_200_OK,
)
def read_relations():
    """
    Retourne toutes les relations du Knowledge Graph.
    """

    return get_relations()


@router.get(
    "/entity/{entity_id}",
    response_model=List[Relation],
    status_code=status.HTTP_200_OK,
)
def read_entity_relations(
    entity_id: int,
):
    """
    Retourne toutes les relations liées à une entité.

    Une relation est retournée si l'entité est :
    - la source
    - ou la cible
    """

    return get_entity_relations(entity_id)


@router.get(
    "/{relation_id}",
    response_model=Relation,
    status_code=status.HTTP_200_OK,
)
def read_relation(
    relation_id: int,
):
    """
    Retourne une relation par son identifiant.
    """

    relation = get_relation(
        relation_id
    )

    if relation is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Relation not found",
        )

    return relation


# ============================================================
# Protected routes
# ============================================================


@router.post(
    "/",
    response_model=Relation,
    status_code=status.HTTP_201_CREATED,
)
def create_relation_route(
    relation: RelationCreate,
    current_user=Depends(get_current_user),
):
    """
    Crée une nouvelle relation.

    Une entité ne peut pas être liée à elle-même.
    """

    if (
        relation.source_entity_id
        == relation.target_entity_id
    ):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="An entity cannot be related to itself.",
        )

    try:
        return create_new_relation(
            relation
        )

    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=str(exc),
        ) from exc


@router.delete(
    "/{relation_id}",
    status_code=status.HTTP_200_OK,
)
def delete_relation_route(
    relation_id: int,
    current_user=Depends(get_current_user),
):
    """
    Supprime une relation.
    """

    deleted = delete_existing_relation(
        relation_id
    )

    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Relation not found",
        )

    return {
        "message": "Relation deleted successfully"
    }