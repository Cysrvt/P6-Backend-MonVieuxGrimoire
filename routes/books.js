const express = require('express');
const booksCtrl = require('../controllers/books')

const router = express.Router();

router.post('/', booksCtrl.createBook)
// router.post('/:id/rating')

router.put('/:id', booksCtrl.updateBook)

router.delete('/:id', booksCtrl.deleteBook)

// router.get('/bestrating')
router.get('/:id', booksCtrl.getOneBook)
router.get('/', booksCtrl.getAllBooks)

module.exports = router;
