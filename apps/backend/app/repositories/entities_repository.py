import json

from psycopg2.extras import RealDictCursor

from app.db.connection import get_conn


# ============================================================
# Get all entities
# ============================================================


def get_all_entities():
    conn = get_conn()

    cur = conn.cursor(
        cursor_factory=RealDictCursor
    )

    try:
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
        cur.close()
        conn.close()


# ============================================================
# Get entity by ID
# ============================================================


def get_entity_by_id(entity_id: int):
    conn = get_conn()

    cur = conn.cursor(
        cursor_factory=RealDictCursor
    )

    try:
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
        cur.close()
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

    cur = conn.cursor(
        cursor_factory=RealDictCursor
    )

    try:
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

        conn.commit()

        return get_entity_by_id(row["id"])

    except Exception:
        conn.rollback()
        raise

    finally:
        cur.close()
        conn.close()


# ============================================================
# Update entity
# ============================================================


def update_entity(
    entity_id: int,
    type_id,
    name,
    description,
    metadata,
):
    conn = get_conn()

    cur = conn.cursor(
        cursor_factory=RealDictCursor
    )

    try:
        cur.execute(
            """
            UPDATE entities
            SET
                type_id = COALESCE(%s, type_id),
                name = COALESCE(%s, name),
                description = COALESCE(
                    %s,
                    description
                ),
                metadata = COALESCE(
                    %s,
                    metadata
                )
            WHERE id = %s
            RETURNING id
            """,
            (
                type_id,
                name,
                description,
                json.dumps(metadata)
                if metadata is not None
                else None,
                entity_id,
            ),
        )

        row = cur.fetchone()

        if row is None:
            conn.rollback()
            return None

        conn.commit()

        return get_entity_by_id(row["id"])

    except Exception:
        conn.rollback()
        raise

    finally:
        cur.close()
        conn.close()


# ============================================================
# Delete entity
# ============================================================


def delete_entity(entity_id: int):
    conn = get_conn()

    cur = conn.cursor()

    try:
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
        cur.close()
        conn.close()