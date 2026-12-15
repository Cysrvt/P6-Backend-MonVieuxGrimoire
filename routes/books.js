const express = require('express');
const booksCtrl = require('../controllers/books');
const auth = require('../middlewares/auth');
const multer = require('../middlewares/multer-config');

const router = express.Router();

router.post('/', auth, multer, booksCtrl.createBook)
router.post('/:id/rating', auth, booksCtrl.addRating)

router.put('/:id', auth, multer, booksCtrl.updateBook)

router.delete('/:id', auth, booksCtrl.deleteBook)

router.get('/bestrating', booksCtrl.getBestRating)
router.get('/:id', booksCtrl.getOneBook)
router.get('/', booksCtrl.getAllBooks)

module.exports = router;
