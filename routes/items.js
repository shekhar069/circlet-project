const router = require('express').Router();
const auth = require('../middleware/auth');
const { createItem, getItems, getItem, updateItem, deleteItem } = require('../controllers/items');

router.post('/', auth, createItem);
router.get('/', auth, getItems);
router.get('/:id', auth, getItem);
router.put('/:id', auth, updateItem);
router.delete('/:id', auth, deleteItem);

module.exports = router;
