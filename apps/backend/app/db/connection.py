import psycopg2


def get_conn():
    return psycopg2.connect(
        host="db",
        database="knowledge_atlas",
        user="atlas",
        password="atlas_password",
        port=5432
    )