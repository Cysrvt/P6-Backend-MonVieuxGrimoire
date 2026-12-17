# Mon Vieux Grimoire - Backend

## Présentation du projet

Mon Vieux Grimoire est un projet réalisé dans le cadre de la formation Développeur Web d'OpenClassrooms.

L'objectif est de développer une API REST pour un site de référencement et de notation de livres, permettant aux utilisateurs de partager leurs lectures et de consulter les avis des autres membres.

## Technologies utilisées

- Node.js : environnement d'exécution JavaScript.
- Express : création du serveur et des routes API.
- MongoDB : base de données NoSQL.
- Mongoose : modélisation et gestion des données.
- Bcrypt : hachage des mots de passe.
- JSON Web Token (JWT) : authentification des utilisateurs.
- Multer : gestion des fichiers envoyés.
- Sharp : optimisation des images.
- Dotenv : gestion des variables d'environnement.

## Fonctionnalités

- Inscription et connexion des utilisateurs.
- Consultation des livres.
- Ajout, modification et suppression des livres.
- Notation des livres de 0 à 5.
- Calcul automatique de la moyenne des notes.
- Affichage des trois livres les mieux notés.
- Optimisation automatique des images.

## Installation

### Prérequis

- Node.js dans une version compatible avec les dépendances.
- npm.
- Une base de données MongoDB.
- Le front-end fourni par OpenClassrooms.

### 1. Cloner le dépôt

```bash
git clone https://github.com/Cysrvt/P6-Backend-MonVieuxGrimoire.git
cd P6-Backend-MonVieuxGrimoire
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Configurer les variables d'environnement

Créer un fichier `.env` à la racine du projet en utilisant le fichier `.env.example` comme modèle.

```env
PORT=4000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Renseigner une chaîne de connexion MongoDB valide ainsi qu'une clé secrète JWT personnelle et suffisamment robuste.

### 4. Démarrer le serveur

```bash
node server.js
```

Le serveur est accessible à l'adresse :

`http://localhost:4000`

Le dossier `images` est automatiquement créé au démarrage du serveur.

## Structure du projet

```text
P6-Backend-MonVieuxGrimoire/
├── controllers/
│   ├── books.js
│   └── user.js
├── middlewares/
│   ├── auth.js
│   ├── multer-config.js
│   └── sharp-config.js
├── models/
│   ├── book.js
│   └── user.js
├── routes/
│   ├── books.js
│   └── user.js
├── images/
├── .env.example
├── .gitignore
├── app.js
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

- `controllers` : logique métier de l'application.
- `middlewares` : authentification, gestion et optimisation des images.
- `models` : schémas de données Mongoose.
- `routes` : définition des routes de l'API.
- `images` : stockage des couvertures de livres.
- `app.js` : configuration de l'application Express.
- `server.js` : démarrage du serveur HTTP.

## Routes de l'API

| Méthode | Route | Description | Authentification |
|---|---|---|---|
| POST | /api/auth/signup | Inscription | Non |
| POST | /api/auth/login | Connexion | Non |
| GET | /api/books | Récupérer tous les livres | Non |
| GET | /api/books/bestrating | Récupérer les trois meilleurs livres | Non |
| GET | /api/books/:id | Récupérer un livre | Non |
| POST | /api/books | Ajouter un livre | Oui |
| PUT | /api/books/:id | Modifier un livre | Oui |
| DELETE | /api/books/:id | Supprimer un livre | Oui |
| POST | /api/books/:id/rating | Noter un livre | Oui |

## Sécurité

Plusieurs mesures de sécurité sont mises en place :

- Hachage des mots de passe avec Bcrypt.
- Authentification par token JWT valable 24 heures.
- Unicité des adresses électroniques.
- Protection des informations sensibles par des variables d'environnement.
- Vérification des droits de modification et de suppression des livres.
- Contrôle des propriétés reçues lors de la création et de la modification des livres.
- Validation des notes et vérification des doublons de notation.
- Contrôle du format et de la taille des images envoyées.

## Optimisation des images et Green Code

Afin de limiter l'espace de stockage et le volume de données transférées, les images sont optimisées avec Sharp.

- Formats acceptés : JPEG, PNG et WebP.
- Taille maximale des fichiers envoyés : 5 Mo.
- Redimensionnement dans une limite de 800 × 1200 pixels.
- Conservation des proportions originales.
- Aucun agrandissement des petites images.
- Conversion au format WebP avec une qualité de 80.
- Suppression des anciennes images lors du remplacement d'une couverture ou de la suppression d'un livre.
- Nettoyage des nouvelles images lorsque l'enregistrement ou la modification d'un livre échoue.

Ces optimisations contribuent à réduire la consommation de ressources de l'application.

## Auteur

Projet 6 - Formation Développeur Web - OpenClassrooms.

Développé par [Cysrvt](https://github.com/Cysrvt).
