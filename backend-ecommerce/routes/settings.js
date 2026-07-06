const express = require('express');
const router = express.Router();
const settingsController = require('../controllers/settingsController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');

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

// Public read
router.get('/', settingsController.getSettings);

// Admin update: accepts 'featured' file and fields like 'categories' as JSON, or files named 'cat_clothes', 'cat_bags', etc.
router.put('/', authMiddleware, adminMiddleware, upload.fields([
  { name: 'featured', maxCount: 1 },
  { name: 'cat_clothes', maxCount: 1 },
  { name: 'cat_bags', maxCount: 1 },
  { name: 'cat_accessories', maxCount: 1 },
  { name: 'cat_lifestyle', maxCount: 1 }
]), settingsController.updateSettings);

module.exports = router;
