from datetime import datetime, timezone

from app.routes import auth as auth_routes
from app.services import auth_service


def test_register_success(client, monkeypatch):
    user = {
        "id": 101,
        "email": "test@example.com",
        "created_at": datetime.now(timezone.utc),
    }

    monkeypatch.setattr(
        auth_routes,
        "register_user",
        lambda data: user,
    )

    response = client.post(
        "/auth/register",
        json={
            "email": "test@example.com",
            "password": "secure-password-123",
        },
    )

    assert response.status_code == 201
    assert response.json()["id"] == 101
    assert response.json()["email"] == "test@example.com"
    assert "password_hash" not in response.json()


def test_register_duplicate_email(client, monkeypatch):
    def duplicate_user(data):
        raise ValueError("Un utilisateur existe déjà.")

    monkeypatch.setattr(
        auth_routes,
        "register_user",
        duplicate_user,
    )

    response = client.post(
        "/auth/register",
        json={
            "email": "test@example.com",
            "password": "secure-password-123",
        },
    )

    assert response.status_code == 409


def test_register_rejects_short_password(client):
    response = client.post(
        "/auth/register",
        json={
            "email": "test@example.com",
            "password": "123",
        },
    )

    assert response.status_code == 422


def test_register_rejects_invalid_email(client):
    response = client.post(
        "/auth/register",
        json={
            "email": "invalid-email",
            "password": "secure-password-123",
        },
    )

    assert response.status_code == 422


def test_login_success(client, monkeypatch):
    expected_token = {
        "access_token": "fake-test-token",
        "token_type": "bearer",
    }

    monkeypatch.setattr(
        auth_routes,
        "login_user",
        lambda data: expected_token,
    )

    response = client.post(
        "/auth/login",
        json={
            "email": "test@example.com",
            "password": "secure-password-123",
        },
    )

    assert response.status_code == 200
    assert response.json() == expected_token


def test_login_invalid_credentials(client, monkeypatch):
    def invalid_login(data):
        raise ValueError("Email ou mot de passe incorrect.")

    monkeypatch.setattr(
        auth_routes,
        "login_user",
        invalid_login,
    )

    response = client.post(
        "/auth/login",
        json={
            "email": "test@example.com",
            "password": "wrong-password",
        },
    )

    assert response.status_code == 401
    assert "WWW-Authenticate" in response.headers


def test_jwt_creation_and_decoding():
    token = auth_service.create_access_token(
        user_id=42,
        email="test@example.com",
    )

    payload = auth_service.decode_access_token(token)

    assert payload["sub"] == "42"
    assert payload["email"] == "test@example.com"


def test_invalid_jwt_is_rejected():
    try:
        auth_service.decode_access_token("invalid-token")
        assert False, "Un token invalide aurait dû être rejeté."
    except ValueError:
        pass
