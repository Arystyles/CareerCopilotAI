const express = require('express');
const router = express.Router();
const { analyzeSkillGap, getSkillGaps } = require('../controllers/skillGapController');
const { protect } = require('../middleware/auth');

router.route('/')
  .post(protect, analyzeSkillGap)
  .get(protect, getSkillGaps);

module.exports = router;
