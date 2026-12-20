
import { apiFetch } from "@/services/api";
import type { Relation } from "@/services/graph.service";

export interface RelationCreate {
  source_entity_id: number;
  relation_type: string;
  target_entity_id: number;
  metadata?: Record<string, unknown>;
}

async function handleResponse<T>(
  response: Response,
): Promise<T> {
  if (!response.ok) {
    let message = `Erreur HTTP ${response.status}`;

    try {
      const data = await response.json();

      if (typeof data.detail === "string") {
        message = data.detail;
      }
    } catch {
      // Réponse non JSON.
    }

    throw new Error(message);
  }

  return response.json() as Promise<T>;
}

export async function getRelations(): Promise<Relation[]> {
  const response = await apiFetch("/relations/");
  return handleResponse<Relation[]>(response);
}

export async function getRelation(
  id: number,
): Promise<Relation> {
  const response = await apiFetch(`/relations/${id}`);
  return handleResponse<Relation>(response);
}

export async function createRelation(
  data: RelationCreate,
): Promise<Relation> {
  const response = await apiFetch("/relations/", {
    method: "POST",
    body: JSON.stringify(data),
  });

  return handleResponse<Relation>(response);
}

export async function deleteRelation(
  id: number,
): Promise<void> {
  const response = await apiFetch(`/relations/${id}`, {
    method: "DELETE",
  });

  await handleResponse<{ message: string }>(response);
}
