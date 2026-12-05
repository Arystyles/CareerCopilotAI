const express = require('express');
const router = express.Router();
const {
  startInterview,
  submitAnswer,
  completeInterview,
  getInterviews
} = require('../controllers/interviewController');
const { protect } = require('../middleware/auth');

router.route('/')
  .get(protect, getInterviews)
  .post(protect, startInterview);

router.put('/:id/answer', protect, submitAnswer);
router.put('/:id/complete', protect, completeInterview);

module.exports = router;
