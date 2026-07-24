from app.db.connection import get_conn


def get_all_animals():
    conn = get_conn()
    cur = conn.cursor()

    cur.execute("""
        SELECT
            id,
            name,
            description,
            category
        FROM animals
        ORDER BY id
    """)

    rows = cur.fetchall()

    cur.close()
    conn.close()

    return rows


def get_animal_by_id(animal_id: int):
    conn = get_conn()
    cur = conn.cursor()

    cur.execute("""
        SELECT
            id,
            name,
            description,
            category
        FROM animals
        WHERE id=%s
    """, (animal_id,))

    row = cur.fetchone()

    cur.close()
    conn.close()

    return row


def create_animal(name, description, category):
    conn = get_conn()
    cur = conn.cursor()

    cur.execute("""
        INSERT INTO animals(name, description, category)
        VALUES(%s,%s,%s)
        RETURNING id
    """, (name, description, category))

    animal_id = cur.fetchone()[0]

    conn.commit()

    cur.close()
    conn.close()

    return animal_id


def update_animal(animal_id, name, description, category):
    conn = get_conn()
    cur = conn.cursor()

    cur.execute("""
        UPDATE animals
        SET
            name=%s,
            description=%s,
            category=%s
        WHERE id=%s
    """, (
        name,
        description,
        category,
        animal_id
    ))

    updated = cur.rowcount

    conn.commit()

    cur.close()
    conn.close()

    return updated


def delete_animal(animal_id):
    conn = get_conn()
    cur = conn.cursor()

    cur.execute("""
        DELETE FROM animals
        WHERE id=%s
    """, (animal_id,))

    deleted = cur.rowcount

    conn.commit()

    cur.close()
    conn.close()

    return deleted