const express = require('express');
const router = express.Router();
const { getAnalytics } = require('../controllers/careerController');
const { protect } = require('../middleware/auth');

router.get('/analytics', protect, getAnalytics);

module.exports = router;
