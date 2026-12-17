require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const booksRoutes = require('./routes/books')
const userRoutes = require('./routes/user')
const path = require('path');
const fs = require('fs');

const app = express();

//Créer automatiquement le dossier "images" au démarrage du serveur
fs.mkdirSync(path.join(__dirname, 'images'), { recursive: true });

// Se connecter a MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Connexion à MongoDB réussie!'))
    .catch(error => console.error(
        'Connexion à MongoDB échouée :',
        error.message
    ));

// Gérer les erreurs de CORS
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content, Accept, Content-Type, Authorization');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
    next();
});

app.use(express.json());

app.use('/api/books', booksRoutes)
app.use('/api/auth', userRoutes)
app.use('/images', express.static(path.join(__dirname, 'images')))

module.exports = app;