from psycopg2.extras import RealDictCursor

from app.db.connection import get_conn


def get_all_entity_types():
    conn = get_conn()
    cur = conn.cursor(cursor_factory=RealDictCursor)

    try:
        cur.execute("""
            SELECT id, name, description
            FROM entity_types
            ORDER BY id
        """)
        return cur.fetchall()
    finally:
        cur.close()
        conn.close()


def get_entity_type_by_id(type_id: int):
    conn = get_conn()
    cur = conn.cursor(cursor_factory=RealDictCursor)

    try:
        cur.execute("""
            SELECT id, name, description
            FROM entity_types
            WHERE id = %s
        """, (type_id,))
        return cur.fetchone()
    finally:
        cur.close()
        conn.close()


def create_entity_type(name: str, description=None):
    conn = get_conn()
    cur = conn.cursor(cursor_factory=RealDictCursor)

    try:
        cur.execute("""
            INSERT INTO entity_types (name, description)
            VALUES (%s, %s)
            RETURNING id
        """, (name, description))

        row = cur.fetchone()
        conn.commit()

        return get_entity_type_by_id(row["id"])

    except Exception:
        conn.rollback()
        raise
    finally:
        cur.close()
        conn.close()


def update_entity_type(type_id: int, updates: dict):
    conn = get_conn()
    cur = conn.cursor(cursor_factory=RealDictCursor)

    try:
        allowed_fields = {"name", "description"}

        updates = {
            key: value
            for key, value in updates.items()
            if key in allowed_fields
        }

        if not updates:
            return get_entity_type_by_id(type_id)

        fields = []
        values = []

        for key, value in updates.items():
            fields.append(f"{key} = %s")
            values.append(value)

        values.append(type_id)

        query = f"""
            UPDATE entity_types
            SET {", ".join(fields)}
            WHERE id = %s
            RETURNING id
        """

        cur.execute(query, tuple(values))
        row = cur.fetchone()

        if row is None:
            conn.rollback()
            return None

        conn.commit()
        return get_entity_type_by_id(row["id"])

    except Exception:
        conn.rollback()
        raise
    finally:
        cur.close()
        conn.close()


def delete_entity_type(type_id: int) -> bool:
    conn = get_conn()
    cur = conn.cursor()

    try:
        cur.execute("""
            DELETE FROM entity_types
            WHERE id = %s
        """, (type_id,))

        deleted = cur.rowcount > 0
        conn.commit()

        return deleted

    except Exception:
        conn.rollback()
        raise
    finally:
        cur.close()
        conn.close()
