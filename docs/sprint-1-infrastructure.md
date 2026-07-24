# Sprint 1 — Infrastructure (Knowledge Atlas)

# Objectif

Le premier sprint avait pour objectif de mettre en place une infrastructure moderne, stable et évolutive permettant le développement du projet **Knowledge Atlas**.

À l'issue de ce sprint, le projet devait disposer :

* d'un frontend fonctionnel
* d'un backend fonctionnel
* d'une base de données PostgreSQL
* d'une architecture de projet claire
* d'un environnement Docker entièrement opérationnel
* d'un dépôt GitHub correctement configuré

---

# Technologies utilisées

| Domaine             | Technologie        |
| ------------------- | ------------------ |
| Frontend            | Next.js 16         |
| Langage Frontend    | TypeScript         |
| Backend             | FastAPI            |
| Langage Backend     | Python 3.11        |
| Base de données     | PostgreSQL 16      |
| Conteneurisation    | Docker             |
| Orchestration       | Docker Compose     |
| Versioning          | Git                |
| Hébergement du code | GitHub (SSH)       |
| IDE                 | Visual Studio Code |

---

# 1. Préparation de l'environnement

## Installation des outils

Les outils suivants ont été installés avant le début du développement :

* Git
* GitHub
* Docker Desktop
* Docker Compose
* Python
* pip
* environnement virtuel Python (venv)
* Node.js
* npm
* Visual Studio Code

---

# 2. Initialisation du dépôt Git

Création du projet :

```bash
mkdir knowledge-atlas
cd knowledge-atlas
git init
```

Création de la branche principale :

```bash
git branch -M main
```

Création de la branche de développement :

```bash
git checkout -b develop
```

---

# 3. Configuration GitHub (SSH)

Création d'une clé SSH :

```bash
ssh-keygen -t ed25519 -C "email@example.com"
```

Ajout de la clé à l'agent SSH :

```bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

Test de la connexion :

```bash
ssh -T git@github.com
```

Ajout du dépôt distant :

```bash
git remote add origin git@github.com:<username>/knowledge-atlas.git
```

Premier push :

```bash
git push -u origin main
```

---

# 4. Architecture du projet

Organisation retenue :

```text
knowledge-atlas/
│
├── apps/
│   ├── backend/
│   └── frontend/
│
├── database/
│   ├── init.sql
│   ├── migrations/
│   ├── schema/
│   └── seeds/
│
├── docker/
├── docs/
├── packages/
├── scripts/
│
├── docker-compose.yml
├── README.md
├── ROADMAP.md
├── VISION.md
├── LICENSE
└── .gitignore
```

Cette organisation permet :

* une séparation claire des responsabilités
* une meilleure maintenabilité
* une évolution facilitée du projet
* une architecture proche des standards professionnels

---

# 5. Création du Frontend

Création du projet Next.js :

```bash
npx create-next-app@latest apps/frontend
```

Options sélectionnées :

* TypeScript
* App Router
* Turbopack
* ESLint

Installation des dépendances :

```bash
npm install
```

Lancement du serveur :

```bash
npm run dev
```

Application accessible sur :

```
http://localhost:3000
```

---

# 6. Création du Backend

Création de l'environnement virtuel :

```bash
python -m venv .venv
```

Activation :

Linux

```bash
source .venv/bin/activate
```

Windows

```powershell
.venv\Scripts\activate
```

Installation des dépendances :

```bash
pip install fastapi
pip install uvicorn
pip install psycopg2-binary
```

Création du fichier requirements :

```bash
pip freeze > requirements.txt
```

Installation ultérieure :

```bash
pip install -r requirements.txt
```

---

# 7. Dockerfile Backend

Le backend est conteneurisé grâce au Dockerfile suivant :

```Dockerfile
FROM python:3.11

WORKDIR /app

COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

Fonctionnement :

* téléchargement de Python
* création du répertoire de travail
* installation des dépendances
* copie du projet
* lancement automatique de FastAPI

---

# 8. Dockerfile Frontend

Le frontend utilise Node.js 20 Alpine.

Principe :

* copie du package.json
* installation des dépendances
* copie du projet
* lancement de Next.js

Commande exécutée :

```bash
npm run dev
```

---

# 9. Configuration PostgreSQL

Choix :

* PostgreSQL 16

Configuration :

Utilisateur :

```
atlas
```

Mot de passe :

```
atlas_password
```

Base :

```
knowledge_atlas
```

Port :

```
5432
```

---

# 10. Initialisation automatique de la base

Le fichier :

```
database/init.sql
```

est exécuté automatiquement lors de la création du volume Docker.

Il crée :

* la table `animals`
* les premières données de démonstration

---

# 11. Docker Compose

Trois services sont orchestrés.

## PostgreSQL

Container :

```
knowledge_atlas_db
```

## Backend

Container :

```
knowledge_atlas_backend
```

Commande :

```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

Port :

```
8000
```

## Frontend

Container :

```
knowledge_atlas_frontend
```

Commande :

```bash
npm run dev
```

Port :

```
3000
```

---

# 12. Commandes Docker utilisées

Construction des images :

```bash
docker compose build
```

Construction + lancement :

```bash
docker compose up --build
```

Lancement :

```bash
docker compose up
```

Arrêt :

```bash
docker compose down
```

Suppression des volumes :

```bash
docker compose down -v
```

Lister les conteneurs :

```bash
docker ps
```

Lister tous les conteneurs :

```bash
docker ps -a
```

Lister les images :

```bash
docker images
```

Lister les volumes :

```bash
docker volume ls
```

Supprimer un volume :

```bash
docker volume rm knowledge-atlas_db_data
```

Voir les logs :

```bash
docker compose logs
```

Logs d'un service :

```bash
docker compose logs backend
```

Entrer dans PostgreSQL :

```bash
docker exec -it knowledge_atlas_db psql -U atlas -d knowledge_atlas
```

Reconstruire complètement :

```bash
docker compose down -v
docker compose up --build
```

---

# 13. Vérification de l'infrastructure

Frontend :

```
http://localhost:3000
```

Backend :

```
http://localhost:8000
```

Documentation Swagger :

```
http://localhost:8000/docs
```

Base PostgreSQL :

```
localhost:5432
```

---

# 14. Difficultés rencontrées

Au cours du Sprint 1, plusieurs problèmes ont été rencontrés puis résolus :

* configuration SSH GitHub
* mauvaise organisation initiale du backend
* doublons de fichiers
* erreurs d'import Python
* erreurs Pylance
* mauvais chemin du fichier `init.sql`
* conflit entre les dossiers `db` et `database`
* erreur de montage Docker
* erreur de configuration du Dockerfile
* volume PostgreSQL empêchant la réinitialisation de la base
* correction de Docker Compose
* validation de la communication entre les trois conteneurs

Toutes ces corrections ont permis d'obtenir une infrastructure fiable.

---

# 15. Résultat obtenu

À la fin de ce Sprint :

✅ dépôt GitHub opérationnel

✅ architecture professionnelle

✅ frontend Next.js fonctionnel

✅ backend FastAPI fonctionnel

✅ PostgreSQL opérationnel

✅ Docker Compose entièrement fonctionnel

✅ communication entre les trois services validée

✅ initialisation automatique de la base

✅ documentation du projet mise en place

---

# Conclusion

Le Sprint 1 constitue les fondations techniques de **Knowledge Atlas**.

L'ensemble de l'infrastructure est désormais opérationnel et suffisamment robuste pour accueillir les développements applicatifs des prochains sprints.

Le Sprint 2 sera consacré à la mise en place de la première API REST, à l'architecture en couches (Routes → Services → Repositories), aux modèles Pydantic et aux premiers accès à la base de données