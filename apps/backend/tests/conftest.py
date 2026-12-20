import os

# Configuration de test définie avant l'import de l'application.
os.environ.setdefault(
    "SECRET_KEY",
    "knowledge-atlas-test-secret-key-not-for-production",
)
os.environ.setdefault("ALGORITHM", "HS256")
os.environ.setdefault("ACCESS_TOKEN_EXPIRE_MINUTES", "60")

import pytest
from fastapi.testclient import TestClient

from app.main import app


@pytest.fixture
def client():
    with TestClient(app) as test_client:
        yield test_client
