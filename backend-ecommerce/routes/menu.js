const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');

// Multer setup for local uploads
const storage = multer.diskStorage({
	destination: function (req, file, cb) {
		cb(null, path.join(__dirname, '..', 'uploads'));
	},
	filename: function (req, file, cb) {
		const unique = Date.now() + '-' + Math.round(Math.random() * 1E9);
		const ext = path.extname(file.originalname);
		cb(null, unique + ext);
	}
});
const upload = multer({ storage });

// Public routes
router.get('/', menuController.getAllMenuItems);
router.get('/:id', menuController.getMenuItem);

// Seller routes (authenticated users can create items)
// Accept multiple images under the field name 'images'
router.post('/', authMiddleware, upload.array('images', 6), menuController.createMenuItem);
// Sellers can update/delete their own items; admin can update/delete any
router.put('/:id', authMiddleware, upload.array('images', 6), menuController.updateMenuItem);
router.delete('/:id', authMiddleware, menuController.deleteMenuItem);

// Authenticated seller's items
router.get('/mine', authMiddleware, menuController.getMyMenuItems);

module.exports = router;
