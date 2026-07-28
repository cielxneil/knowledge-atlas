/* DROP TABLE IF EXISTS animals; */

CREATE TABLE IF NOT EXISTS animals (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    category TEXT
);

INSERT INTO animals (name, description, category)
VALUES
('Lion', 'Big wild cat', 'mammal'),
('Eagle', 'Bird of prey', 'bird'),
('Shark', 'Ocean predator', 'fish');
