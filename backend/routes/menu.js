const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// Public routes
router.get('/', menuController.getAllMenuItems);
router.get('/:id', menuController.getMenuItem);

// Seller routes (authenticated users can create items)
router.post('/', authMiddleware, menuController.createMenuItem);
// Sellers can update/delete their own items; admin can update/delete any
router.put('/:id', authMiddleware, menuController.updateMenuItem);
router.delete('/:id', authMiddleware, menuController.deleteMenuItem);

// Authenticated seller's items
router.get('/mine', authMiddleware, menuController.getMyMenuItems);

module.exports = router;
