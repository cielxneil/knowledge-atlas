import json

from psycopg2.extras import RealDictCursor

from app.db.connection import get_conn


# ============================================================
# Base relation query
# ============================================================

RELATION_SELECT = """
    SELECT
        r.id,
        r.source_entity_id,
        source.name AS source_entity_name,
        r.relation_type,
        r.target_entity_id,
        target.name AS target_entity_name,
        r.metadata,
        r.created_at
    FROM relations r
    JOIN entities source
        ON source.id = r.source_entity_id
    JOIN entities target
        ON target.id = r.target_entity_id
"""


# ============================================================
# Get all relations
# ============================================================

def get_all_relations():
    conn = get_conn()
    cur = conn.cursor(cursor_factory=RealDictCursor)

    try:
        cur.execute(
            RELATION_SELECT
            + """
            ORDER BY r.id
            """
        )

        return cur.fetchall()

    finally:
        cur.close()
        conn.close()


# ============================================================
# Get relation by ID
# ============================================================

def get_relation_by_id(
    relation_id: int,
):
    conn = get_conn()
    cur = conn.cursor(cursor_factory=RealDictCursor)

    try:
        cur.execute(
            RELATION_SELECT
            + """
            WHERE r.id = %s
            """,
            (relation_id,),
        )

        return cur.fetchone()

    finally:
        cur.close()
        conn.close()


# ============================================================
# Get relations for entity
# ============================================================

def get_relations_for_entity(
    entity_id: int,
):
    conn = get_conn()
    cur = conn.cursor(cursor_factory=RealDictCursor)

    try:
        cur.execute(
            RELATION_SELECT
            + """
            WHERE
                r.source_entity_id = %s
                OR
                r.target_entity_id = %s
            ORDER BY r.id
            """,
            (
                entity_id,
                entity_id,
            ),
        )

        return cur.fetchall()

    finally:
        cur.close()
        conn.close()


# ============================================================
# Create relation
# ============================================================

def create_relation(
    source_entity_id: int,
    relation_type: str,
    target_entity_id: int,
    metadata: dict,
):
    conn = get_conn()
    cur = conn.cursor(cursor_factory=RealDictCursor)

    try:
        cur.execute(
            """
            INSERT INTO relations (
                source_entity_id,
                relation_type,
                target_entity_id,
                metadata
            )
            VALUES (%s, %s, %s, %s)
            RETURNING id
            """,
            (
                source_entity_id,
                relation_type,
                target_entity_id,
                json.dumps(metadata),
            ),
        )

        row = cur.fetchone()

        conn.commit()

        return get_relation_by_id(row["id"])

    except Exception:
        conn.rollback()
        raise

    finally:
        cur.close()
        conn.close()


# ============================================================
# Delete relation
# ============================================================

def delete_relation(
    relation_id: int,
):
    conn = get_conn()
    cur = conn.cursor()

    try:
        cur.execute(
            """
            DELETE FROM relations
            WHERE id = %s
            """,
            (relation_id,),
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