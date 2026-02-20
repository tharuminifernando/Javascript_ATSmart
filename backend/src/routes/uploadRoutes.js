const express = require('express');
const router = express.Router();
const uploadController = require('../controllers/uploadController');
const uploadMiddleware = require('../middleware/uploadMiddleware');

// Upload resume endpoint
router.post('/', uploadMiddleware.single('resume'), uploadController.uploadResume);

module.exports = router;
