export interface Entity {
  id: number;
  type_id: number;
  type_name: string;
  name: string;
  description: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
}

export interface EntityType {
  id: number;
  name: string;
  description: string | null;
}

export interface EntityCreate {
  type_id: number;
  name: string;
  description?: string | null;
  metadata?: Record<string, unknown>;
}

export interface EntityUpdate {
  type_id?: number;
  name?: string;
  description?: string | null;
  metadata?: Record<string, unknown>;
}

export interface EntityTypeCreate {
  name: string;
  description?: string | null;
}

export interface EntityTypeUpdate {
  name?: string;
  description?: string | null;
}
