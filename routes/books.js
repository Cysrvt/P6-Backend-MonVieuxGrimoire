const express = require('express');
const booksCtrl = require('../controllers/books');
const auth = require('../middlewares/auth');
const multer = require('../middlewares/multer-config');
const sharp = require('../middlewares/sharp-config');

const router = express.Router();

router.post('/', auth, multer, sharp, booksCtrl.createBook)
router.post('/:id/rating', auth, booksCtrl.addRating)

router.put('/:id', auth, multer, sharp, booksCtrl.updateBook)

router.delete('/:id', auth, booksCtrl.deleteBook)

router.get('/bestrating', booksCtrl.getBestRating)
router.get('/:id', booksCtrl.getOneBook)
router.get('/', booksCtrl.getAllBooks)

module.exports = router;
