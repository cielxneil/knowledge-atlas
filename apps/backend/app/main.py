from fastapi import FastAPI

from app.routes.animals import router as animals_router

app = FastAPI(
    title="Knowledge Atlas API",
    version="1.0.0",
)

app.include_router(animals_router)


@app.get("/")
def home():
    return {
        "message": "Knowledge Atlas API is running"
    }
