
import os
from datetime import datetime, timedelta, timezone

from jose import JWTError, jwt
from passlib.context import CryptContext

from app.models.user import UserCreate, UserLogin
from app.repositories.users_repository import (
    create_user,
    get_user_by_email,
    get_user_by_id,
)


# ============================================================
# JWT configuration
# ============================================================

SECRET_KEY = os.getenv("SECRET_KEY")

ALGORITHM = os.getenv(
    "ALGORITHM",
    "HS256",
)

ACCESS_TOKEN_EXPIRE_MINUTES = int(
    os.getenv(
        "ACCESS_TOKEN_EXPIRE_MINUTES",
        "60",
    )
)

if not SECRET_KEY:
    raise RuntimeError(
        "SECRET_KEY environment variable is not configured."
    )


# ============================================================
# Password hashing
# ============================================================

pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto",
)


def hash_password(password: str) -> str:
    """
    Hash un mot de passe avec bcrypt.
    """

    return pwd_context.hash(password)


def verify_password(
    plain_password: str,
    hashed_password: str,
) -> bool:
    """
    Vérifie qu'un mot de passe correspond à son hash.
    """

    return pwd_context.verify(
        plain_password,
        hashed_password,
    )


# ============================================================
# User registration
# ============================================================

def register_user(
    user_data: UserCreate,
):
    """
    Crée un nouvel utilisateur.

    Vérifie d'abord que l'adresse email
    n'est pas déjà utilisée.
    """

    existing_user = get_user_by_email(
        user_data.email
    )

    if existing_user:
        raise ValueError(
            "Un utilisateur existe déjà avec cet email."
        )

    password_hash = hash_password(
        user_data.password
    )

    return create_user(
        email=user_data.email,
        password_hash=password_hash,
    )


# ============================================================
# Authentication
# ============================================================

def authenticate_user(
    user_data: UserLogin,
):
    """
    Vérifie les identifiants d'un utilisateur.

    Retourne l'utilisateur si les identifiants
    sont valides.
    """

    user = get_user_by_email(
        user_data.email
    )

    if not user:
        raise ValueError(
            "Email ou mot de passe incorrect."
        )

    password_valid = verify_password(
        user_data.password,
        user["password_hash"],
    )

    if not password_valid:
        raise ValueError(
            "Email ou mot de passe incorrect."
        )

    return user


# ============================================================
# JWT creation
# ============================================================

def create_access_token(
    user_id: int,
    email: str,
) -> str:
    """
    Génère un JWT pour l'utilisateur.
    """

    expires_at = (
        datetime.now(timezone.utc)
        + timedelta(
            minutes=ACCESS_TOKEN_EXPIRE_MINUTES
        )
    )

    payload = {
        "sub": str(user_id),
        "email": email,
        "exp": expires_at,
    }

    return jwt.encode(
        payload,
        SECRET_KEY,
        algorithm=ALGORITHM,
    )


# ============================================================
# JWT decoding
# ============================================================

def decode_access_token(
    token: str,
) -> dict:
    """
    Décode et valide un JWT.

    Lève ValueError si le token est invalide
    ou expiré.
    """

    try:
        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM],
        )

        return payload

    except JWTError as error:
        raise ValueError(
            "Token invalide ou expiré."
        ) from error


# ============================================================
# Login
# ============================================================

def login_user(
    user_data: UserLogin,
):
    """
    Authentifie un utilisateur et retourne un JWT.
    """

    user = authenticate_user(
        user_data
    )

    access_token = create_access_token(
        user_id=user["id"],
        email=user["email"],
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
    }


# ============================================================
# Current user
# ============================================================

def get_current_user_from_token(
    token: str,
):
    """
    Récupère l'utilisateur associé à un JWT.

    Retourne uniquement les informations publiques
    de l'utilisateur, sans son password_hash.
    """

    payload = decode_access_token(
        token
    )

    user_id = payload.get("sub")

    if not user_id:
        raise ValueError(
            "Token invalide."
        )

    try:
        user_id = int(user_id)

    except (TypeError, ValueError) as error:
        raise ValueError(
            "Identifiant utilisateur invalide."
        ) from error

    user = get_user_by_id(
        user_id
    )

    if not user:
        raise ValueError(
            "Utilisateur introuvable."
        )

    return {
        "id": user["id"],
        "email": user["email"],
        "created_at": user["created_at"],
    }
