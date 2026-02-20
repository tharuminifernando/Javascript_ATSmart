const express = require('express');
const router = express.Router();
const analyzeController = require('../controllers/analyzeController');

// Analyze resume endpoint
router.post('/', analyzeController.analyzeResume);

module.exports = router;
