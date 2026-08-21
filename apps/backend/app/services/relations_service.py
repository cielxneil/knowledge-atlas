from typing import Optional

from psycopg2 import IntegrityError

from app.models.entity import (
    Relation,
    RelationCreate,
)

from app.repositories.relations_repository import (
    create_relation,
    delete_relation,
    get_all_relations,
    get_relation_by_id,
    get_relations_for_entity,
)


# ============================================================
# Build relation
# ============================================================


def _build_relation(row: dict) -> Relation:
    """
    Transforme une ligne PostgreSQL en objet Relation.
    """

    return Relation(
        id=row["id"],
        source_entity_id=row["source_entity_id"],
        source_entity_name=row["source_entity_name"],
        relation_type=row["relation_type"],
        target_entity_id=row["target_entity_id"],
        target_entity_name=row["target_entity_name"],
        metadata=row.get("metadata") or {},
        created_at=row["created_at"],
    )


# ============================================================
# Get all relations
# ============================================================


def get_relations() -> list[Relation]:
    """
    Retourne toutes les relations du Knowledge Graph.
    """

    rows = get_all_relations()

    return [
        _build_relation(row)
        for row in rows
    ]


# ============================================================
# Get relation
# ============================================================


def get_relation(
    relation_id: int,
) -> Optional[Relation]:
    """
    Retourne une relation par son identifiant.
    """

    row = get_relation_by_id(
        relation_id
    )

    if row is None:
        return None

    return _build_relation(row)


# ============================================================
# Get relations for entity
# ============================================================


def get_entity_relations(
    entity_id: int,
) -> list[Relation]:
    """
    Retourne toutes les relations liées à une entité.
    """

    rows = get_relations_for_entity(
        entity_id
    )

    return [
        _build_relation(row)
        for row in rows
    ]


# ============================================================
# Create relation
# ============================================================


def create_new_relation(
    data: RelationCreate,
) -> Relation:
    """
    Crée une nouvelle relation.
    """

    try:
        row = create_relation(
            source_entity_id=data.source_entity_id,
            relation_type=data.relation_type,
            target_entity_id=data.target_entity_id,
            metadata=data.metadata,
        )

    except IntegrityError as exc:
        raise ValueError(
            "Relation already exists or references an invalid entity."
        ) from exc

    return _build_relation(row)


# ============================================================
# Delete relation
# ============================================================


def delete_existing_relation(
    relation_id: int,
) -> bool:
    """
    Supprime une relation.

    Retourne True si la relation existait.
    """

    deleted = delete_relation(
        relation_id
    )

    return deleted > 0