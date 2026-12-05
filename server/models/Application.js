const mongoose = require('mongoose');

const applicationSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    company: {
      type: String,
      required: true,
    },
    position: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['Wishlist', 'Applied', 'Interviewing', 'Offer', 'Rejected'],
      default: 'Wishlist',
    },
    dateApplied: Date,
    location: String,
    salary: String,
    notes: String,
    link: String,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Application', applicationSchema);
