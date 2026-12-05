const express = require('express');
const router = express.Router();
const {
  generateResumeSuggestions,
  analyzeResume,
  careerChat,
} = require('../controllers/aiController');
const { protect } = require('../middleware/auth');

router.post('/resume-suggest', protect, generateResumeSuggestions);
router.post('/resume-analyze', protect, analyzeResume);
router.post('/chat', protect, careerChat);

module.exports = router;
