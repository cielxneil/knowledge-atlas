import json

from app.db.connection import get_conn


def get_all_animals():
    """
    Retourne tous les animaux.
    """

    conn = get_conn()
    cur = conn.cursor()

    cur.execute("""
        SELECT
            id,
            name,
            description,
            category,
            habitat,
            characteristics
        FROM animals
        ORDER BY id
    """)

    rows = cur.fetchall()

    cur.close()
    conn.close()

    return rows


def get_animal_by_id(animal_id: int):
    """
    Retourne un animal à partir de son identifiant.
    """

    conn = get_conn()
    cur = conn.cursor()

    cur.execute("""
        SELECT
            id,
            name,
            description,
            category,
            habitat,
            characteristics
        FROM animals
        WHERE id = %s
    """, (animal_id,))

    row = cur.fetchone()

    cur.close()
    conn.close()

    return row


def create_animal(
    name,
    description,
    category,
    habitat,
    characteristics
):
    """
    Ajoute un nouvel animal.
    """

    conn = get_conn()
    cur = conn.cursor()

    cur.execute("""
        INSERT INTO animals (
            name,
            description,
            category,
            habitat,
            characteristics
        )
        VALUES (%s, %s, %s, %s, %s)
        RETURNING id
    """, (
        name,
        description,
        category,
        habitat,
        json.dumps(characteristics)
    ))

    animal_id = cur.fetchone()[0]

    conn.commit()

    cur.close()
    conn.close()

    return animal_id


def update_animal(
    animal_id,
    name,
    description,
    category,
    habitat,
    characteristics
):
    """
    Met à jour un animal.
    """

    conn = get_conn()
    cur = conn.cursor()

    cur.execute("""
        UPDATE animals
        SET
            name = %s,
            description = %s,
            category = %s,
            habitat = %s,
            characteristics = %s
        WHERE id = %s
    """, (
        name,
        description,
        category,
        habitat,
        json.dumps(characteristics),
        animal_id
    ))

    updated = cur.rowcount

    conn.commit()

    cur.close()
    conn.close()

    return updated


def delete_animal(animal_id):
    """
    Supprime un animal.
    """

    conn = get_conn()
    cur = conn.cursor()

    cur.execute("""
        DELETE FROM animals
        WHERE id = %s
    """, (animal_id,))

    deleted = cur.rowcount

    conn.commit()

    cur.close()
    conn.close()

    return deleted