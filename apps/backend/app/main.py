from fastapi import FastAPI
import psycopg2

app = FastAPI()

conn = psycopg2.connect(
    host="localhost",
    database="knowledge_atlas",
    user="atlas",
    password="atlas_password",
    port=5432
)

@app.get("/")
def home():
    return {"message": "Knowledge Atlas API is running"}

@app.get("/animals")
def get_animals():
    cur = conn.cursor()
    cur.execute("SELECT id, name, description, category FROM animals")
    rows = cur.fetchall()

    return [
        {"id": r[0], "name": r[1], "description": r[2], "category": r[3]}
        for r in rows
    ]