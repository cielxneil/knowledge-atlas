import { apiFetch } from "./api";

export interface Entity {
  id: number;
  type_id: number;
  type_name: string;
  name: string;
  description: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
}

export interface Relation {
  id: number;
  source_entity_id: number;
  source_entity_name: string;
  relation_type: string;
  target_entity_id: number;
  target_entity_name: string;
  metadata: Record<string, unknown>;
  created_at: string;
}

export async function getGraphData(): Promise<{
  entities: Entity[];
  relations: Relation[];
}> {
  const [entitiesResponse, relationsResponse] = await Promise.all([
    apiFetch("/entities/"),
    apiFetch("/relations/"),
  ]);

  if (!entitiesResponse.ok) {
    throw new Error(
      `Erreur lors du chargement des entités : HTTP ${entitiesResponse.status}`,
    );
  }

  if (!relationsResponse.ok) {
    throw new Error(
      `Erreur lors du chargement des relations : HTTP ${relationsResponse.status}`,
    );
  }

  const entities = (await entitiesResponse.json()) as Entity[];
  const relations = (await relationsResponse.json()) as Relation[];

  return { entities, relations };
}