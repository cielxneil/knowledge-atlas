// ============================================================
// Knowledge Atlas
// Authentication API Service
// ============================================================

import type {
  LoginData,
  RegisterData,
  TokenResponse,
  User,
} from "../types/auth";


// ============================================================
// Configuration
// ============================================================

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:8000";


// ============================================================
// Register
// ============================================================

export async function registerUser(
  data: RegisterData,
): Promise<User> {
  const response = await fetch(
    `${API_URL}/auth/register`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(data),
    },
  );

  if (!response.ok) {
    const errorData = await response.json().catch(
      () => null,
    );

    throw new Error(
      errorData?.detail ??
        `Erreur HTTP ${response.status}`,
    );
  }

  return response.json();
}


// ============================================================
// Login
// ============================================================

export async function loginUser(
  data: LoginData,
): Promise<TokenResponse> {
  const response = await fetch(
    `${API_URL}/auth/login`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(data),
    },
  );

  if (!response.ok) {
    const errorData = await response.json().catch(
      () => null,
    );

    throw new Error(
      errorData?.detail ??
        `Erreur HTTP ${response.status}`,
    );
  }

  const tokenData =
    (await response.json()) as TokenResponse;


  // ----------------------------------------------------------
  // Store JWT
  // ----------------------------------------------------------

  if (typeof window !== "undefined") {
    localStorage.setItem(
      "access_token",
      tokenData.access_token,
    );

    localStorage.setItem(
      "token_type",
      tokenData.token_type,
    );
  }

  return tokenData;
}


// ============================================================
// Logout
// ============================================================

export function logoutUser(): void {
  if (typeof window === "undefined") {
    return;
  }

  localStorage.removeItem(
    "access_token",
  );

  localStorage.removeItem(
    "token_type",
  );
}


// ============================================================
// Get token
// ============================================================

export function getAccessToken(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  return localStorage.getItem(
    "access_token",
  );
}


// ============================================================
// Authentication status
// ============================================================

export function isAuthenticated(): boolean {
  return getAccessToken() !== null;
}