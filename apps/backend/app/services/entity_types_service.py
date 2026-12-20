from typing import Optional

from app.models.entity_type import (
    EntityType,
    EntityTypeCreate,
    EntityTypeUpdate,
)

from app.repositories.entity_types_repository import (
    create_entity_type,
    delete_entity_type,
    get_all_entity_types,
    get_entity_type_by_id,
    update_entity_type,
)


def _build_entity_type(row: dict) -> EntityType:
    return EntityType(
        id=row["id"],
        name=row["name"],
        description=row.get("description"),
    )


def get_entity_types() -> list[EntityType]:
    return [
        _build_entity_type(row)
        for row in get_all_entity_types()
    ]


def get_entity_type(type_id: int) -> Optional[EntityType]:
    row = get_entity_type_by_id(type_id)

    if row is None:
        return None

    return _build_entity_type(row)


def create_new_entity_type(data: EntityTypeCreate) -> EntityType:
    row = create_entity_type(
        name=data.name.strip(),
        description=data.description,
    )

    return _build_entity_type(row)


def update_existing_entity_type(
    type_id: int,
    data: EntityTypeUpdate,
) -> Optional[EntityType]:
    updates = data.model_dump(exclude_unset=True)

    row = update_entity_type(type_id, updates)

    if row is None:
        return None

    return _build_entity_type(row)


def delete_existing_entity_type(type_id: int) -> bool:
    return delete_entity_type(type_id)
