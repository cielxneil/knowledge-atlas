-- ============================================================
-- KNOWLEDGE ATLAS
-- Migration 002
-- Add unique relation path constraint
-- ============================================================

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_constraint
        WHERE conname = 'uq_relations_unique_path'
          AND conrelid = 'public.relations'::regclass
    ) THEN

        ALTER TABLE public.relations
        ADD CONSTRAINT uq_relations_unique_path
        UNIQUE (
            source_entity_id,
            relation_type,
            target_entity_id
        );

    END IF;
END
$$;
