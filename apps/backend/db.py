import psycopg2

conn = psycopg2.connect(
    host="localhost",
    database="knowledge_atlas",
    user="atlas",
    password="atlas_password",
    port=5432
)

cursor = conn.cursor()