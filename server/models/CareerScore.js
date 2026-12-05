const mongoose = require('mongoose');

const careerScoreSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    resumeScore: {
      type: Number,
      default: 0,
    },
    interviewScore: {
      type: Number,
      default: 0,
    },
    skillScore: {
      type: Number,
      default: 0,
    },
    applicationsCount: {
      type: Number,
      default: 0,
    },
    history: [
      {
        date: {
          type: Date,
          default: Date.now,
        },
        score: Number,
        category: String, // 'Resume', 'Interview', 'Overall'
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('CareerScore', careerScoreSchema);
