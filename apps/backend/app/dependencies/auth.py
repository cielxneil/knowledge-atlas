from fastapi import Depends, HTTPException, status
from fastapi.security import (
    HTTPAuthorizationCredentials,
    HTTPBearer,
)

from app.services.auth_service import (
    get_current_user_from_token,
)


# ============================================================
# Authentication scheme
# ============================================================

security = HTTPBearer()


# ============================================================
# Current user dependency
# ============================================================

def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(
        security
    ),
):
    """
    Récupère l'utilisateur actuellement authentifié
    à partir du JWT envoyé dans le header Authorization.
    """

    token = credentials.credentials

    try:
        return get_current_user_from_token(
            token
        )

    except ValueError as error:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(error),
            headers={
                "WWW-Authenticate": "Bearer",
            },
        ) from error