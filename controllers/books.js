const Book = require('../models/book');
const fs = require('fs');


const deleteImage = (filename) => {
    if (filename) {
        fs.unlink(`images/${filename}`, (error) => {
            if (error) {
                console.error(error);
            }
        });
    }
};

exports.createBook = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: 'Une image est obligatoire !'
            });
        }

        const bookObject = JSON.parse(req.body.book);

        const grade = bookObject.ratings[0].grade;

        if (!Number.isInteger(grade) || grade < 0 || grade > 5) {
            throw new Error('Note invalide !');
        }

        const book = new Book({
            title: bookObject.title,
            author: bookObject.author,
            year: bookObject.year,
            genre: bookObject.genre,
            userId: req.auth.userId,
            imageUrl: `${req.protocol}://${req.get('host')}/images/${req.file.filename}`,
            ratings: [{
                userId: req.auth.userId,
                grade: grade
            }],
            averageRating: grade
        });

        await book.save();

        res.status(201).json({
            message: 'Livre enregistré !'
        });

    } catch (error) {
        deleteImage(req.file?.filename);
        res.status(400).json({ error });
    }
};

exports.updateBook = async (req, res, next) => {
    try {
        const book = await Book.findOne({ _id: req.params.id });

        if (!book) {
            deleteImage(req.file?.filename);
            return res.status(404).json({
                message: 'Livre introuvable !'
            });
        }

        if (book.userId !== req.auth.userId) {
            deleteImage(req.file?.filename);
            return res.status(403).json({
                message: 'Requête non autorisée !'
            });
        }

        const bookObject = req.file
            ? JSON.parse(req.body.book)
            : req.body;

        const updatedBook = {
            title: bookObject.title,
            author: bookObject.author,
            year: bookObject.year,
            genre: bookObject.genre
        };

        if (req.file) {
            updatedBook.imageUrl = `${req.protocol}://${req.get('host')}/images/${req.file.filename}`;
        }

        await Book.updateOne(
            { _id: req.params.id },
            updatedBook,
            { runValidators: true }
        );

        if (req.file) {
            deleteImage(book.imageUrl.split('/images/')[1]);
        }

        res.status(200).json({
            message: 'Livre modifié !'
        });

    } catch (error) {
        deleteImage(req.file?.filename);
        res.status(400).json({ error });
    }
};

exports.deleteBook = async (req, res, next) => {
    try {
        const book = await Book.findOne({ _id: req.params.id });

        if (!book) {
            return res.status(404).json({
                message: 'Livre introuvable !'
            });
        }

        if (book.userId !== req.auth.userId) {
            return res.status(403).json({
                message: 'Requête non autorisée !'
            });
        }

        await Book.deleteOne({ _id: req.params.id });

        deleteImage(book.imageUrl.split('/images/')[1]);

        res.status(200).json({
            message: 'Livre supprimé !'
        });

    } catch (error) {
        res.status(500).json({ error });
    }
};

exports.getOneBook = async (req, res, next) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: 'Livre introuvable !'
            });
        }

        res.status(200).json(book);

    } catch (error) {
        res.status(400).json({
            message: 'Impossible de récupérer le livre'
        });
    }
};

exports.getAllBooks = async (req, res, next) => {
    try {
        const books = await Book.find();

        res.status(200).json(books);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Impossible de récupérer les livres'
        });
    }
};


exports.addRating = async (req, res, next) => {
    try {
        const book = await Book.findOne({ _id: req.params.id });

        if (!book) {
            return res.status(404).json({
                message: 'Livre introuvable !'
            });
        }

        const userId = req.auth.userId;
        const grade = req.body.rating;

        if (!Number.isInteger(grade) || grade < 0 || grade > 5) {
            return res.status(400).json({
                message: 'Note invalide !'
            });
        }

        if (book.ratings.some(rating => rating.userId === userId)) {
            return res.status(400).json({
                message: 'Vous avez déjà noté ce livre !'
            });
        }

        book.ratings.push({
            userId: userId,
            grade: grade
        });

        const totalRatings = book.ratings.reduce(
            (total, rating) => total + rating.grade, 0
        );

        book.averageRating = totalRatings / book.ratings.length;

        const updatedBook = await book.save();

        res.status(200).json(updatedBook);

    } catch (error) {
        res.status(400).json({ error });
    }
};

exports.getBestRating = async (req, res, next) => {
    try {
        const books = await Book.find()
            .sort({ averageRating: -1 })
            .limit(3);

        res.status(200).json(books);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Impossible de récupérer les livres les mieux notés'
        });
    }
};
