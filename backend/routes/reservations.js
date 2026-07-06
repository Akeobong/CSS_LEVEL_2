const express = require('express');
const router = express.Router();
const reservationController = require('../controllers/reservationController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// Public route
router.post('/', reservationController.createReservation);

// Protected routes
router.get('/user/my-reservations', authMiddleware, reservationController.getUserReservations);
router.get('/:id', reservationController.getReservation);

// Admin routes
router.get('/', authMiddleware, adminMiddleware, reservationController.getAllReservations);
router.put('/:id', authMiddleware, adminMiddleware, reservationController.updateReservation);
router.put('/:id/cancel', authMiddleware, adminMiddleware, reservationController.cancelReservation);

module.exports = router;
