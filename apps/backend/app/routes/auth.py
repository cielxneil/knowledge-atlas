from fastapi import APIRouter, HTTPException, status

from app.models.user import (
    Token,
    User,
    UserCreate,
    UserLogin,
)
from app.services.auth_service import (
    login_user,
    register_user,
)


# ============================================================
# Authentication router
# ============================================================

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"],
)


# ============================================================
# Register
# ============================================================

@router.post(
    "/register",
    response_model=User,
    status_code=status.HTTP_201_CREATED,
)
def register(
    user_data: UserCreate,
):
    """
    Crée un nouvel utilisateur.
    """

    try:
        user = register_user(
            user_data
        )

        return {
            "id": user["id"],
            "email": user["email"],
            "created_at": user["created_at"],
        }

    except ValueError as error:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=str(error),
        ) from error


# ============================================================
# Login
# ============================================================

@router.post(
    "/login",
    response_model=Token,
)
def login(
    user_data: UserLogin,
):
    """
    Authentifie un utilisateur et retourne un JWT.
    """

    try:
        return login_user(
            user_data
        )

    except ValueError as error:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(error),
            headers={
                "WWW-Authenticate": "Bearer",
            },
        ) from error