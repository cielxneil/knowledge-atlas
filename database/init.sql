CREATE TABLE IF NOT EXISTS animals (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    category TEXT,
    habitat TEXT,
    characteristics JSONB DEFAULT '[]'
);

INSERT INTO animals (
    name,
    description,
    category,
    habitat,
    characteristics
)
VALUES
(
    'Lion',
    'Grand félin vivant en groupe.',
    'Mammifère',
    'Savane africaine',
    '["Prédateur","Vit en groupe","Rugit"]'
),
(
    'Eagle',
    'Grand rapace au vol puissant.',
    'Oiseau',
    'Montagnes et falaises',
    '["Vue exceptionnelle","Carnivore","Peut planer longtemps"]'
),
(
    'Shark',
    'Prédateur marin.',
    'Poisson',
    'Océans',
    '["Excellent nageur","Prédateur","Plusieurs rangées de dents"]'
);