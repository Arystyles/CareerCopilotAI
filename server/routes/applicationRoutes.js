const express = require('express');
const router = express.Router();
const {
  addApplication,
  getApplications,
  updateApplication,
  deleteApplication
} = require('../controllers/applicationController');
const { protect } = require('../middleware/auth');

router.route('/')
  .get(protect, getApplications)
  .post(protect, addApplication);

router.route('/:id')
  .put(protect, updateApplication)
  .delete(protect, deleteApplication);

module.exports = router;
