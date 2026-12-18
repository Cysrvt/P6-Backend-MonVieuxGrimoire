# Mon Vieux Grimoire - Backend

## Présentation du projet

Mon Vieux Grimoire est un projet réalisé dans le cadre de la formation Développeur Web d'OpenClassrooms.

Ce dépôt contient la partie backend de l'application, permettant de gérer les utilisateurs, les livres, les couvertures et les systèmes de notation grâce à une API REST.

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
- Optimisation automatique des couvertures de livres.
- Protection des routes nécessitant une authentification.

## Prérequis

Avant d'installer le projet, disposer des éléments suivants :

- Node.js
- npm
- Git
- Un compte MongoDB Atlas et un cluster MongoDB configuré.
- Le frontend du projet Mon Vieux Grimoire.

## Installation

### 1. Cloner le dépôt

```bash
git clone https://github.com/Cysrvt/P6-Backend-MonVieuxGrimoire.git
```

Accéder au dossier du projet :

```bash
cd P6-Backend-MonVieuxGrimoire
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Configurer les variables d'environnement

Créer un fichier `.env` à la racine du projet en utilisant le fichier `.env.example` fourni.

```bash
cp .env.example .env
```

Le fichier `.env` doit contenir les variables suivantes :

```dotenv
PORT=4000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>/<database>
JWT_SECRET=your_secret_key
```

#### Configuration de MongoDB

Depuis MongoDB Atlas :

- Créer ou sélectionner un cluster.
- Créer un utilisateur disposant des droits de lecture et d'écriture sur la base de données.
- Autoriser son adresse IP dans les paramètres d'accès réseau.
- Récupérer la chaîne de connexion MongoDB.
- Renseigner cette chaîne de connexion dans la variable `MONGODB_URI`.
- Indiquer le nom de la base de données souhaitée dans la chaîne de connexion.

La base de données sera automatiquement créée lors du premier enregistrement de données.

#### Génération de la clé secrète JWT

Exécuter la commande suivante dans le terminal afin de générer une clé secrète aléatoire :

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Copier la clé générée dans la variable `JWT_SECRET` du fichier `.env`.

Le fichier `.env` contient des informations confidentielles et ne doit jamais être publié sur GitHub.

### 4. Créer le dossier images

Créer un dossier `images` à la racine du backend :

```bash
mkdir images
```

Ce dossier permet de stocker les couvertures des livres après leur optimisation par Sharp.

Le dossier et les images qu'il contient ne sont pas versionnés sur GitHub.

### 5. Démarrer le serveur

```bash
node server.js
```

Le serveur est accessible à l'adresse :

http://localhost:4000

Une fois le serveur démarré, vérifier que la connexion à MongoDB est réussie dans le terminal.

### 6. Démarrer le frontend

Accéder au dossier du frontend du projet Mon Vieux Grimoire dans un autre terminal.

Installer les dépendances :

```bash
npm install
```

Démarrer le frontend :

```bash
npm start
```

L'application est accessible à l'adresse suivante :

http://localhost:3000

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
├── .env
├── .env.example
├── .gitignore
├── app.js
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

- `controllers/` : gestion de la logique métier de l'application.
- `middlewares/` : authentification, gestion et optimisation des images.
- `models/` : définition des schémas de données Mongoose.
- `routes/` : définition des routes de l'API.
- `images/` : stockage local des couvertures de livres.
- `app.js` : configuration de l'application Express et connexion à MongoDB.
- `server.js` : création et démarrage du serveur HTTP.
- `.env` : variables d'environnement confidentielles.
- `.env.example` : modèle de configuration des variables d'environnement.

## Routes de l'API

### Authentification

| Méthode | Route | Description | Authentification |
|---|---|---|---|
| POST | `/api/auth/signup` | Inscription d'un utilisateur | Non |
| POST | `/api/auth/login` | Connexion d'un utilisateur | Non |

### Livres

| Méthode | Route | Description | Authentification |
|---|---|---|---|
| GET | `/api/books` | Récupérer tous les livres | Non |
| GET | `/api/books/bestrating` | Récupérer les trois livres les mieux notés | Non |
| GET | `/api/books/:id` | Récupérer un livre | Non |
| POST | `/api/books` | Ajouter un livre | Oui |
| PUT | `/api/books/:id` | Modifier un livre | Oui |
| DELETE | `/api/books/:id` | Supprimer un livre | Oui |
| POST | `/api/books/:id/rating` | Noter un livre | Oui |

## Sécurité

Plusieurs mesures de sécurité ont été mises en place :

- Hachage des mots de passe avec Bcrypt.
- Vérification de l'unicité des adresses email.
- Authentification par token JWT avec une durée de validité de 24 heures.
- Protection des routes sensibles par un middleware d'authentification.
- Vérification de l'identité du propriétaire avant la modification ou la suppression d'un livre.
- Sélection explicite des données autorisées lors de la création et de la modification d'un livre.
- Validation des notes comprises entre 0 et 5.
- Limitation à une seule note par utilisateur et par livre.
- Vérification du format et de la taille des images envoyées.
- Protection des informations confidentielles grâce aux variables d'environnement.

## Optimisation des images et Green Code

Dans une démarche de Green Code, les couvertures des livres sont optimisées automatiquement grâce à Sharp.

Les optimisations réalisées sont les suivantes :

- Limitation de la taille des fichiers envoyés à 5 Mo.
- Acceptation des formats JPEG/JPG, PNG et WebP.
- Redimensionnement des images dans une limite de 800 × 1200 pixels.
- Conservation des proportions originales.
- Absence d'agrandissement des images de petite taille.
- Conversion au format WebP.
- Compression avec une qualité de 80 %.
- Génération d'un nom de fichier unique.
- Suppression des anciennes couvertures lors du remplacement d'une image.
- Suppression des couvertures associées lors de la suppression d'un livre.

Ces optimisations permettent de réduire l'espace de stockage utilisé, le volume de données transférées et le temps de chargement des images.

## Auteur

Projet 6 - Formation Développeur Web - OpenClassrooms.

Développé par [Cysrvt](https://github.com/Cysrvt).