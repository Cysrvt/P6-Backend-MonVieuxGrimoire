const express = require('express');
const booksCtrl = require('../controllers/books')
const auth = require('../middlewares/auth')

const router = express.Router();

router.post('/', auth, booksCtrl.createBook)
// router.post('/:id/rating')

router.put('/:id', auth, booksCtrl.updateBook)

router.delete('/:id', auth, booksCtrl.deleteBook)

// router.get('/bestrating')
router.get('/:id', booksCtrl.getOneBook)
router.get('/', booksCtrl.getAllBooks)

module.exports = router;
