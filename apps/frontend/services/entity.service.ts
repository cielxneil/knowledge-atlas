import { apiFetch } from "@/services/api";

import type {
  Entity,
  EntityCreate,
  EntityUpdate,
  EntityType,
  EntityTypeCreate,
  EntityTypeUpdate,
} from "@/types/entity";

async function handleResponse<T>(
  response: Response,
): Promise<T> {
  if (!response.ok) {
    let message = `Erreur HTTP ${response.status}`;

    try {
      const data = await response.json();

      if (typeof data.detail === "string") {
        message = data.detail;
      } else if (Array.isArray(data.detail)) {
        message = data.detail
          .map((item: { msg?: string }) => item.msg ?? "Erreur de validation")
          .join(", ");
      }
    } catch {
      // Réponse sans JSON exploitable.
    }

    throw new Error(message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

// ============================================================
// ENTITIES
// ============================================================

export async function getEntities(): Promise<Entity[]> {
  const response = await apiFetch("/entities/");

  return handleResponse<Entity[]>(response);
}

export async function getEntity(
  id: number,
): Promise<Entity> {
  const response = await apiFetch(`/entities/${id}`);

  return handleResponse<Entity>(response);
}

export async function createEntity(
  data: EntityCreate,
): Promise<Entity> {
  const response = await apiFetch("/entities/", {
    method: "POST",
    body: JSON.stringify(data),
  });

  return handleResponse<Entity>(response);
}

export async function updateEntity(
  id: number,
  data: EntityUpdate,
): Promise<Entity> {
  const response = await apiFetch(`/entities/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });

  return handleResponse<Entity>(response);
}

export async function deleteEntity(
  id: number,
): Promise<void> {
  const response = await apiFetch(`/entities/${id}`, {
    method: "DELETE",
  });

  await handleResponse<unknown>(response);
}

// ============================================================
// ENTITY TYPES
// ============================================================

export async function getEntityTypes(): Promise<EntityType[]> {
  const response = await apiFetch("/entity-types/");

  return handleResponse<EntityType[]>(response);
}

export async function createEntityType(
  data: EntityTypeCreate,
): Promise<EntityType> {
  const response = await apiFetch("/entity-types/", {
    method: "POST",
    body: JSON.stringify(data),
  });

  return handleResponse<EntityType>(response);
}

export async function updateEntityType(
  id: number,
  data: EntityTypeUpdate,
): Promise<EntityType> {
  const response = await apiFetch(`/entity-types/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });

  return handleResponse<EntityType>(response);
}

export async function deleteEntityType(
  id: number,
): Promise<void> {
  const response = await apiFetch(`/entity-types/${id}`, {
    method: "DELETE",
  });

  await handleResponse<unknown>(response);
}
