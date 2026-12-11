const express = require('express');
const booksCtrl = require('../controllers/books')

const router = express.Router();

router.post('/', booksCtrl.createBook)
// router.post('/:id/rating')

// router.put('/:id')

// router.delete('/:id')

// router.get('/bestrating')
// router.get('/:id')
// router.get('/')

module.exports = router;
