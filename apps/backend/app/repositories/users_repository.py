from psycopg2.extras import RealDictCursor

from app.db.connection import get_conn


def get_user_by_email(email: str):
    conn = get_conn()
    cur = conn.cursor(cursor_factory=RealDictCursor)

    try:
        cur.execute(
            """
            SELECT
                id,
                email,
                password_hash,
                created_at
            FROM users
            WHERE email = %s
            """,
            (email,),
        )

        return cur.fetchone()

    finally:
        cur.close()
        conn.close()


def get_user_by_id(user_id: int):
    conn = get_conn()
    cur = conn.cursor(cursor_factory=RealDictCursor)

    try:
        cur.execute(
            """
            SELECT
                id,
                email,
                password_hash,
                created_at
            FROM users
            WHERE id = %s
            """,
            (user_id,),
        )

        return cur.fetchone()

    finally:
        cur.close()
        conn.close()


def create_user(
    email: str,
    password_hash: str,
):
    conn = get_conn()
    cur = conn.cursor(cursor_factory=RealDictCursor)

    try:
        cur.execute(
            """
            INSERT INTO users (
                email,
                password_hash
            )
            VALUES (%s, %s)
            RETURNING
                id,
                email,
                password_hash,
                created_at
            """,
            (
                email,
                password_hash,
            ),
        )

        user = cur.fetchone()

        conn.commit()

        return user

    except Exception:
        conn.rollback()
        raise

    finally:
        cur.close()
        conn.close()
