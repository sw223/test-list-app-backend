const express = require('express');
const router = express.Router();
const itemsController = require('../controllers/items.controller');

router.get('/unselected', (req, res) => itemsController.getUnselected(req, res));
router.get('/selected', (req, res) => itemsController.getSelected(req, res));

router.post('/add', (req, res) => itemsController.addItem(req, res));
router.post('/select', (req, res) => itemsController.selectItem(req, res));
router.post('/unselect', (req, res) => itemsController.unselectItem(req, res));
router.post('/reorder', (req, res) => itemsController.reorderSelected(req, res));

module.exports = router;
