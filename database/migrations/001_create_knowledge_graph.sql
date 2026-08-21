-- ============================================================
-- KNOWLEDGE ATLAS
-- Migration 001
-- Knowledge Graph
-- ============================================================


-- ============================================================
-- TABLE: entity_types
-- ============================================================

CREATE TABLE IF NOT EXISTS entity_types (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL UNIQUE,
    description TEXT
);


-- ============================================================
-- TABLE: entities
-- ============================================================

CREATE TABLE IF NOT EXISTS entities (
    id SERIAL PRIMARY KEY,

    type_id INTEGER NOT NULL,

    name TEXT NOT NULL,

    description TEXT,

    metadata JSONB NOT NULL DEFAULT '{}'::jsonb,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_entities_type
        FOREIGN KEY (type_id)
        REFERENCES entity_types(id)
        ON DELETE RESTRICT
);


-- ============================================================
-- TABLE: relations
-- ============================================================

CREATE TABLE IF NOT EXISTS relations (
    id SERIAL PRIMARY KEY,

    source_entity_id INTEGER NOT NULL,

    relation_type TEXT NOT NULL,

    target_entity_id INTEGER NOT NULL,

    metadata JSONB NOT NULL DEFAULT '{}'::jsonb,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_relations_source
        FOREIGN KEY (source_entity_id)
        REFERENCES entities(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_relations_target
        FOREIGN KEY (target_entity_id)
        REFERENCES entities(id)
        ON DELETE CASCADE,

    CONSTRAINT chk_relations_different_entities
        CHECK (source_entity_id <> target_entity_id)
);


-- ============================================================
-- INDEXES
-- ============================================================

CREATE INDEX IF NOT EXISTS idx_entities_type_id
    ON entities(type_id);

CREATE INDEX IF NOT EXISTS idx_entities_name
    ON entities(name);

CREATE INDEX IF NOT EXISTS idx_relations_source
    ON relations(source_entity_id);

CREATE INDEX IF NOT EXISTS idx_relations_target
    ON relations(target_entity_id);

CREATE INDEX IF NOT EXISTS idx_relations_type
    ON relations(relation_type);
