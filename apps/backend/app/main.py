from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.animals import router as animals_router

app = FastAPI(
    title="Knowledge Atlas API",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:3001",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(animals_router)


@app.get("/")
def home():
    return {
        "message": "Knowledge Atlas API is running"
    }