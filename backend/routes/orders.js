const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// Public route
router.post('/', orderController.createOrder);

// Protected routes
router.get('/user/my-orders', authMiddleware, orderController.getUserOrders);
router.get('/:id', orderController.getOrder);

// Admin routes
router.get('/', authMiddleware, adminMiddleware, orderController.getAllOrders);
router.put('/:id/status', authMiddleware, adminMiddleware, orderController.updateOrderStatus);
router.put('/:id/cancel', authMiddleware, adminMiddleware, orderController.cancelOrder);

module.exports = router;
