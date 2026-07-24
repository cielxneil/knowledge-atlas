# Sprint 3 — API CRUD (Knowledge Atlas)

## Objectif

Développer une API REST complète permettant de gérer les animaux de la base de données PostgreSQL en appliquant une architecture backend propre et évolutive.

L'objectif est de mettre en place un véritable CRUD (Create, Read, Update, Delete) qui servira de base pour l'ensemble des futures entités de Knowledge Atlas.

---

# Technologies

- Python 3.11
- FastAPI
- PostgreSQL 16
- Docker
- Docker Compose
- Pydantic
- psycopg2-binary

---

# Architecture du backend

Le backend suit désormais une architecture en couches.

```
Client HTTP
      │
      ▼
 Routes (FastAPI)
      │
      ▼
 Services
      │
      ▼
 Repositories
      │
      ▼
 PostgreSQL
```

Chaque couche possède une responsabilité précise.

---

# Structure du projet

```
apps/backend/

├── app/
│
├── db/
│   ├── __init__.py
│   └── connection.py
│
├── models/
│   ├── __init__.py
│   └── animal.py
│
├── repositories/
│   └── animals_repository.py
│
├── routes/
│   ├── __init__.py
│   └── animals.py
│
├── services/
│   ├── __init__.py
│   └── animals_service.py
│
├── __init__.py
├── main.py
│
├── Dockerfile
└── requirements.txt
```

---

# Architecture des couches

## main.py

Point d'entrée de l'application.

Responsabilités :

- création de FastAPI
- configuration de l'API
- enregistrement des routes

---

## routes/

Expose les endpoints HTTP.

Exemple :

```
GET /animals
POST /animals
PUT /animals/{id}
DELETE /animals/{id}
```

Les routes ne contiennent aucune logique métier.

---

## services/

Les services contiennent la logique métier.

Ils :

- appellent les repositories
- convertissent les données SQL en objets Pydantic
- effectuent les validations métier

---

## repositories/

Les repositories communiquent directement avec PostgreSQL.

Ils sont responsables de :

- SELECT
- INSERT
- UPDATE
- DELETE

Aucune logique métier ne se trouve ici.

---

## models/

Les modèles Pydantic représentent les objets échangés par l'API.

Ils permettent :

- la validation automatique
- la génération de la documentation Swagger
- le typage Python

---

## db/

Le dossier db centralise la connexion PostgreSQL.

```
connection.py
```

contient la fonction :

```
get_conn()
```

Toutes les connexions passent par cette fonction.

---

# Modèles Pydantic

Le projet utilise plusieurs modèles.

## Animal

Représente un animal complet.

Utilisé pour les réponses de l'API.

---

## AnimalCreate

Utilisé lors d'un POST.

L'identifiant est généré automatiquement.

---

## AnimalUpdate

Utilisé lors d'un PUT.

Permet de modifier un animal existant.

---

# CRUD implémenté

## Lire tous les animaux

```
GET /animals/
```

Retour :

```json
[
  {
    "id": 1,
    "name": "Lion",
    "description": "Big wild cat",
    "category": "mammal"
  }
]
```

---

## Lire un animal

```
GET /animals/{id}
```

Exemple

```
GET /animals/2
```

Retour

```json
{
  "id": 2,
  "name": "Eagle",
  "description": "Bird of prey",
  "category": "bird"
}
```

Si l'animal n'existe pas :

```json
{
    "detail":"Animal not found"
}
```

---

## Ajouter un animal

```
POST /animals/
```

Exemple :

```json
{
    "name":"Tiger",
    "description":"Large feline",
    "category":"mammal"
}
```

Retour :

```json
{
    "id":8,
    "name":"Tiger",
    "description":"Large feline",
    "category":"mammal"
}
```

---

## Modifier un animal

```
PUT /animals/{id}
```

Exemple :

```json
{
    "name":"African Lion",
    "description":"King of the savannah",
    "category":"mammal"
}
```

---

## Supprimer un animal

```
DELETE /animals/{id}
```

Retour :

```json
{
    "message":"Animal deleted successfully"
}
```

---

# Documentation automatique

Grâce à FastAPI, la documentation OpenAPI est générée automatiquement.

Swagger UI :

```
http://localhost:8000/docs
```

Documentation OpenAPI :

```
http://localhost:8000/openapi.json
```

---

# Tests réalisés

Les opérations suivantes ont été validées :

- lecture de tous les animaux
- lecture d'un animal
- ajout d'un animal
- modification d'un animal
- suppression d'un animal
- gestion des erreurs 404

Tous les tests ont été effectués via Swagger UI.

---

# Docker

Le backend est exécuté dans Docker.

Construction :

```bash
docker compose build
```

Lancement :

```bash
docker compose up
```

Ou directement :

```bash
docker compose up --build
```

Arrêt :

```bash
docker compose down
```

Suppression complète de la base :

```bash
docker compose down -v
```

---

# Commandes Git utilisées

Vérification des modifications :

```bash
git status
```

Ajout des fichiers :

```bash
git add .
```

Création du commit :

```bash
git commit -m "refactor: reorganize backend and add animal CRUD"
```

Publication de la branche :

```bash
git push -u origin feature/docker
```

---

# Difficultés rencontrées

Au cours de ce sprint, plusieurs problèmes ont été rencontrés :

- réorganisation complète du backend
- suppression d'un ancien fichier `db.py`
- création des packages Python (`__init__.py`)
- correction des imports FastAPI
- correction du Dockerfile
- correction du point d'entrée Uvicorn
- correction des chemins Docker
- gestion des erreurs HTTP 404
- validation des modèles Pydantic
- réinitialisation des volumes PostgreSQL
- correction des dépendances Python

Toutes ces difficultés ont été résolues.

---

# Résultat

À la fin du Sprint 3, le backend dispose :

- d'une architecture en couches
- d'un CRUD complet
- d'une documentation Swagger
- d'une connexion PostgreSQL stable
- d'une API REST prête à être consommée par le frontend

---

# État du projet

À la fin du Sprint 3, le projet dispose désormais de :

- Infrastructure Docker fonctionnelle
- Frontend Next.js opérationnel
- Backend FastAPI structuré
- PostgreSQL connecté
- Architecture Repository / Service / Route
- Modèles Pydantic
- API REST CRUD complète
- Documentation technique

Le projet est désormais prêt à commencer le **Sprint 4**, consacré à l'intégration du frontend Next.js avec l'API FastAPI.