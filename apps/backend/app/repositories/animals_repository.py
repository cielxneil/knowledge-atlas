import json

from psycopg2.extras import RealDictCursor

from app.db.connection import get_conn


def get_all_animals():
    conn = get_conn()
    cur = conn.cursor(cursor_factory=RealDictCursor)

    try:
        cur.execute(
            """
            SELECT
                id,
                name,
                description,
                category,
                habitat,
                characteristics
            FROM animals
            ORDER BY id
            """
        )

        return cur.fetchall()

    finally:
        cur.close()
        conn.close()


def get_animal_by_id(animal_id: int):
    conn = get_conn()
    cur = conn.cursor(cursor_factory=RealDictCursor)

    try:
        cur.execute(
            """
            SELECT
                id,
                name,
                description,
                category,
                habitat,
                characteristics
            FROM animals
            WHERE id = %s
            """,
            (animal_id,),
        )

        return cur.fetchone()

    finally:
        cur.close()
        conn.close()


def create_animal(
    name,
    description,
    category,
    habitat,
    characteristics,
):
    conn = get_conn()
    cur = conn.cursor(cursor_factory=RealDictCursor)

    try:
        cur.execute(
            """
            INSERT INTO animals (
                name,
                description,
                category,
                habitat,
                characteristics
            )
            VALUES (%s, %s, %s, %s, %s)
            RETURNING
                id,
                name,
                description,
                category,
                habitat,
                characteristics
            """,
            (
                name,
                description,
                category,
                habitat,
                json.dumps(characteristics)
                if characteristics is not None
                else None,
            ),
        )

        row = cur.fetchone()

        conn.commit()

        return row

    except Exception:
        conn.rollback()
        raise

    finally:
        cur.close()
        conn.close()


def update_animal(
    animal_id,
    name,
    description,
    category,
    habitat,
    characteristics,
):
    conn = get_conn()
    cur = conn.cursor(cursor_factory=RealDictCursor)

    try:
        cur.execute(
            """
            UPDATE animals
            SET
                name = %s,
                description = %s,
                category = %s,
                habitat = %s,
                characteristics = %s
            WHERE id = %s
            RETURNING
                id,
                name,
                description,
                category,
                habitat,
                characteristics
            """,
            (
                name,
                description,
                category,
                habitat,
                json.dumps(characteristics)
                if characteristics is not None
                else None,
                animal_id,
            ),
        )

        row = cur.fetchone()

        conn.commit()

        return row

    except Exception:
        conn.rollback()
        raise

    finally:
        cur.close()
        conn.close()


def delete_animal(animal_id: int):
    conn = get_conn()
    cur = conn.cursor()

    try:
        cur.execute(
            """
            DELETE FROM animals
            WHERE id = %s
            """,
            (animal_id,),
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