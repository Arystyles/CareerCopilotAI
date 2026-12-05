const express = require('express');
const router = express.Router();
const {
  generateRoadmap,
  getRoadmaps,
  updateStepStatus
} = require('../controllers/roadmapController');
const { protect } = require('../middleware/auth');

router.route('/')
  .get(protect, getRoadmaps)
  .post(protect, generateRoadmap);

router.put('/:id/step/:stepIndex', protect, updateStepStatus);

module.exports = router;
