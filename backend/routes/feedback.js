const express = require('express');
const router = express.Router();
const feedbackController = require('../controllers/feedbackController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// Public route
router.post('/', feedbackController.submitFeedback);

// Admin routes
router.get('/', authMiddleware, adminMiddleware, feedbackController.getAllFeedback);
router.get('/:id', authMiddleware, adminMiddleware, feedbackController.getFeedback);
router.put('/:id/status', authMiddleware, adminMiddleware, feedbackController.updateFeedbackStatus);
router.delete('/:id', authMiddleware, adminMiddleware, feedbackController.deleteFeedback);

module.exports = router;
