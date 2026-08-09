-- ============================================================
-- KNOWLEDGE ATLAS - DATABASE INITIALIZATION
-- ============================================================

-- ============================================================
-- TABLE: animals
-- ============================================================

CREATE TABLE IF NOT EXISTS animals (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    category TEXT,
    habitat TEXT,
    characteristics JSONB DEFAULT '[]'
);


-- ============================================================
-- INITIAL DATA: animals
-- ============================================================

INSERT INTO animals (
    name,
    description,
    category,
    habitat,
    characteristics
)
SELECT
    'Lion',
    'Grand félin vivant en groupe.',
    'Mammifère',
    'Savane africaine',
    '["Prédateur","Vit en groupe","Rugit"]'::jsonb
WHERE NOT EXISTS (
    SELECT 1 FROM animals WHERE name = 'Lion'
);


INSERT INTO animals (
    name,
    description,
    category,
    habitat,
    characteristics
)
SELECT
    'Eagle',
    'Grand rapace au vol puissant.',
    'Oiseau',
    'Montagnes et falaises',
    '["Vue exceptionnelle","Carnivore","Peut planer longtemps"]'::jsonb
WHERE NOT EXISTS (
    SELECT 1 FROM animals WHERE name = 'Eagle'
);


INSERT INTO animals (
    name,
    description,
    category,
    habitat,
    characteristics
)
SELECT
    'Shark',
    'Prédateur marin.',
    'Poisson',
    'Océans',
    '["Excellent nageur","Prédateur","Plusieurs rangées de dents"]'::jsonb
WHERE NOT EXISTS (
    SELECT 1 FROM animals WHERE name = 'Shark'
);


-- ============================================================
-- TABLE: users
-- ============================================================

CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);