from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.animals import router as animals_router
from app.routes.auth import router as auth_router


# ============================================================
# Application
# ============================================================

app = FastAPI(
    title="Knowledge Atlas API",
    version="1.0.0",
)


# ============================================================
# CORS
# ============================================================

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


# ============================================================
# Routes
# ============================================================

app.include_router(
    animals_router
)

app.include_router(
    auth_router
)


# ============================================================
# Root
# ============================================================

@app.get("/")
def root():
    return {
        "message": "Knowledge Atlas API is running"
    }