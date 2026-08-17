// ============================================================
// Knowledge Atlas
// Animal API Service
// ============================================================

import type {
  Animal,
  AnimalCreate,
  AnimalUpdate,
} from "../types/animal";


// ============================================================
// Configuration
// ============================================================

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:8000";


// ============================================================
// Authentication
// ============================================================

function getAuthToken(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  return localStorage.getItem("access_token");
}


// ============================================================
// Headers
// ============================================================

function getHeaders(): HeadersInit {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };

  const token = getAuthToken();

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}


// ============================================================
// Response handler
// ============================================================

async function handleResponse<T>(
  response: Response,
): Promise<T> {
  if (response.ok) {
    if (response.status === 204) {
      return undefined as T;
    }

    return response.json() as Promise<T>;
  }

  let message = `Erreur HTTP ${response.status}`;

  try {
    const errorData = await response.json();

    if (typeof errorData.detail === "string") {
      message = errorData.detail;
    }
  } catch {
    // Le serveur n'a pas retourné de JSON.
  }

  throw new Error(message);
}


// ============================================================
// GET /animals/
// ============================================================

export async function getAnimals(): Promise<Animal[]> {
  const response = await fetch(
    `${API_URL}/animals/`,
    {
      method: "GET",
      headers: getHeaders(),
    },
  );

  return handleResponse<Animal[]>(response);
}


// ============================================================
// GET /animals/{id}
// ============================================================

export async function getAnimal(
  animalId: number,
): Promise<Animal> {
  const response = await fetch(
    `${API_URL}/animals/${animalId}`,
    {
      method: "GET",
      headers: getHeaders(),
    },
  );

  return handleResponse<Animal>(response);
}


// ============================================================
// POST /animals/
// ============================================================

export async function createAnimal(
  data: AnimalCreate,
): Promise<Animal> {
  const token = getAuthToken();

  if (!token) {
    throw new Error(
      "Vous devez être connecté pour ajouter un animal.",
    );
  }

  const response = await fetch(
    `${API_URL}/animals/`,
    {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(data),
    },
  );

  return handleResponse<Animal>(response);
}


// ============================================================
// PUT /animals/{id}
// ============================================================

export async function updateAnimal(
  animalId: number,
  data: AnimalUpdate,
): Promise<Animal> {
  const token = getAuthToken();

  if (!token) {
    throw new Error(
      "Vous devez être connecté pour modifier un animal.",
    );
  }

  const response = await fetch(
    `${API_URL}/animals/${animalId}`,
    {
      method: "PUT",
      headers: getHeaders(),
      body: JSON.stringify(data),
    },
  );

  return handleResponse<Animal>(response);
}


// ============================================================
// DELETE /animals/{id}
// ============================================================

export async function deleteAnimal(
  animalId: number,
): Promise<void> {
  const token = getAuthToken();

  if (!token) {
    throw new Error(
      "Vous devez être connecté pour supprimer un animal.",
    );
  }

  const response = await fetch(
    `${API_URL}/animals/${animalId}`,
    {
      method: "DELETE",
      headers: getHeaders(),
    },
  );

  await handleResponse<void>(response);
}