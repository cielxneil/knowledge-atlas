from typing import Optional

from app.models.entity import (
    Entity,
    EntityCreate,
    EntityUpdate,
)

from app.repositories.entities_repository import (
    create_entity,
    delete_entity,
    get_all_entities,
    get_entity_by_id,
    update_entity,
)


# ============================================================
# Build entity
# ============================================================


def _build_entity(row: dict) -> Entity:
    """
    Transforme une ligne PostgreSQL en objet Entity.
    """

    return Entity(
        id=row["id"],
        type_id=row["type_id"],
        type_name=row["type_name"],
        name=row["name"],
        description=row.get("description"),
        metadata=row.get("metadata") or {},
        created_at=row["created_at"],
    )


# ============================================================
# Get entities
# ============================================================


def get_entities() -> list[Entity]:
    """
    Retourne toutes les entités.
    """

    rows = get_all_entities()

    return [
        _build_entity(row)
        for row in rows
    ]


# ============================================================
# Get entity
# ============================================================


def get_entity(
    entity_id: int,
) -> Optional[Entity]:
    """
    Retourne une entité par son identifiant.
    """

    row = get_entity_by_id(entity_id)

    if row is None:
        return None

    return _build_entity(row)


# ============================================================
# Create entity
# ============================================================


def create_new_entity(
    data: EntityCreate,
) -> Entity:
    """
    Crée une nouvelle entité.
    """

    row = create_entity(
        type_id=data.type_id,
        name=data.name,
        description=data.description,
        metadata=data.metadata,
    )

    return _build_entity(row)


# ============================================================
# Update entity
# ============================================================


def update_existing_entity(
    entity_id: int,
    data: EntityUpdate,
) -> Optional[Entity]:
    """
    Met à jour uniquement les champs fournis.

    Une description explicitement définie à None
    permet de supprimer sa valeur.
    """

    updates = data.model_dump(exclude_unset=True)

    row = update_entity(
        entity_id=entity_id,
        updates=updates,
    )

    if row is None:
        return None

    return _build_entity(row)


# ============================================================
# Delete entity
# ============================================================


def delete_existing_entity(
    entity_id: int,
) -> bool:
    """
    Supprime une entité.

    Retourne True si une entité a été supprimée,
    False si elle n'existe pas.
    """

    deleted = delete_entity(entity_id)

    return deleted
