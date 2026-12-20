
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.animals import router as animals_router
from app.routes.auth import router as auth_router
from app.routes.entities import router as entities_router
from app.routes.relations import router as relations_router
from app.routes.entity_types import router as entity_types_router


# ============================================================
# Application
# ============================================================

app = FastAPI(
    title="Knowledge Atlas API",
    version="1.0.0",
    description=(
        "API backend for Knowledge Atlas. "
        "Provides animals, authentication, "
        "entity types, entities and knowledge graph relations."
    ),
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

app.include_router(animals_router)
app.include_router(auth_router)
app.include_router(entity_types_router)
app.include_router(entities_router)
app.include_router(relations_router)


# ============================================================
# Root
# ============================================================

@app.get("/")
def root():
    return {
        "message": "Knowledge Atlas API is running"
    }
