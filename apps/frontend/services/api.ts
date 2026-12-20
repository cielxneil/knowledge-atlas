// ============================================================
// Knowledge Atlas
// API Service
// ============================================================

// ============================================================
// Configuration
// ============================================================

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:8000";

// ============================================================
// API Fetch
// ============================================================

export async function apiFetch(
  endpoint: string,
  options: RequestInit = {},
): Promise<Response> {

  // ----------------------------------------------------------
  // Authentication token
  // ----------------------------------------------------------

  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("access_token")
      : null;

  // ----------------------------------------------------------
  // Headers
  // ----------------------------------------------------------

  const headers = new Headers(options.headers);

  if (
    options.body &&
    !(options.body instanceof FormData) &&
    !headers.has("Content-Type")
  ) {
    headers.set(
      "Content-Type",
      "application/json",
    );
  }

  if (token) {
    headers.set(
      "Authorization",
      `Bearer ${token}`,
    );
  }

  // ----------------------------------------------------------
  // Request
  // ----------------------------------------------------------

  return fetch(
    `${API_URL}${endpoint}`,
    {
      ...options,
      headers,
    },
  );
}