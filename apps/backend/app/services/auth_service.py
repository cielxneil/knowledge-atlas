from passlib.context import CryptContext

from app.models.user import UserCreate
from app.repositories.users_repository import (
    create_user,
    get_user_by_email,
)


pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto",
)


def hash_password(password: str) -> str:
    return pwd_context.hash(password)


def verify_password(
    plain_password: str,
    hashed_password: str,
) -> bool:
    return pwd_context.verify(
        plain_password,
        hashed_password,
    )


def register_user(user_data: UserCreate):
    existing_user = get_user_by_email(user_data.email)

    if existing_user:
        raise ValueError("Un utilisateur existe déjà avec cet email.")

    password_hash = hash_password(user_data.password)

    return create_user(
        email=user_data.email,
        password_hash=password_hash,
    )
