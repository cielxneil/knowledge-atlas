
import json

from psycopg2.extras import RealDictCursor

from app.db.connection import get_conn


# ============================================================
# Get all entities
# ============================================================

def get_all_entities():
    conn = get_conn()

    try:
        with conn.cursor(cursor_factory=RealDictCursor) as cur:
            cur.execute(
                """
                SELECT
                    e.id,
                    e.type_id,
                    et.name AS type_name,
                    e.name,
                    e.description,
                    e.metadata,
                    e.created_at
                FROM entities e
                JOIN entity_types et
                    ON et.id = e.type_id
                ORDER BY e.id
                """
            )

            return cur.fetchall()

    finally:
        conn.close()


# ============================================================
# Get entity by ID
# ============================================================

def get_entity_by_id(entity_id: int):
    conn = get_conn()

    try:
        with conn.cursor(cursor_factory=RealDictCursor) as cur:
            cur.execute(
                """
                SELECT
                    e.id,
                    e.type_id,
                    et.name AS type_name,
                    e.name,
                    e.description,
                    e.metadata,
                    e.created_at
                FROM entities e
                JOIN entity_types et
                    ON et.id = e.type_id
                WHERE e.id = %s
                """,
                (entity_id,),
            )

            return cur.fetchone()

    finally:
        conn.close()


# ============================================================
# Create entity
# ============================================================

def create_entity(
    type_id: int,
    name: str,
    description,
    metadata: dict,
):
    conn = get_conn()

    try:
        with conn.cursor(cursor_factory=RealDictCursor) as cur:
            cur.execute(
                """
                INSERT INTO entities (
                    type_id,
                    name,
                    description,
                    metadata
                )
                VALUES (%s, %s, %s, %s)
                RETURNING id
                """,
                (
                    type_id,
                    name,
                    description,
                    json.dumps(metadata),
                ),
            )

            row = cur.fetchone()

            entity_id = row["id"]

            cur.execute(
                """
                SELECT
                    e.id,
                    e.type_id,
                    et.name AS type_name,
                    e.name,
                    e.description,
                    e.metadata,
                    e.created_at
                FROM entities e
                JOIN entity_types et
                    ON et.id = e.type_id
                WHERE e.id = %s
                """,
                (entity_id,),
            )

            entity = cur.fetchone()

        conn.commit()

        return entity

    except Exception:
        conn.rollback()
        raise

    finally:
        conn.close()


# ============================================================
# Update entity
# ============================================================

def update_entity(
    entity_id: int,
    updates: dict,
):
    """
    Met à jour uniquement les champs transmis.

    Champ absent :
        Valeur conservée.

    description = None :
        Description supprimée.
    """

    conn = get_conn()

    try:
        allowed_fields = {
            "type_id",
            "name",
            "description",
            "metadata",
        }

        updates = {
            key: value
            for key, value in updates.items()
            if key in allowed_fields
        }

        updates = {
            key: value
            for key, value in updates.items()
            if value is not None or key == "description"
        }

        with conn.cursor(cursor_factory=RealDictCursor) as cur:

            if updates:

                fields = []
                values = []

                for key, value in updates.items():

                    fields.append(f"{key} = %s")

                    if key == "metadata":
                        value = json.dumps(value)

                    values.append(value)

                values.append(entity_id)

                query = f"""
                    UPDATE entities
                    SET {", ".join(fields)}
                    WHERE id = %s
                """

                cur.execute(query, tuple(values))

                if cur.rowcount == 0:
                    conn.rollback()
                    return None

            cur.execute(
                """
                SELECT
                    e.id,
                    e.type_id,
                    et.name AS type_name,
                    e.name,
                    e.description,
                    e.metadata,
                    e.created_at
                FROM entities e
                JOIN entity_types et
                    ON et.id = e.type_id
                WHERE e.id = %s
                """,
                (entity_id,),
            )

            entity = cur.fetchone()

        conn.commit()

        return entity

    except Exception:
        conn.rollback()
        raise

    finally:
        conn.close()


# ============================================================
# Delete entity
# ============================================================

def delete_entity(entity_id: int):
    conn = get_conn()

    try:
        with conn.cursor() as cur:
            cur.execute(
                """
                DELETE FROM entities
                WHERE id = %s
                """,
                (entity_id,),
            )

            deleted = cur.rowcount

        conn.commit()

        return deleted

    except Exception:
        conn.rollback()
        raise

    finally:
        conn.close()
