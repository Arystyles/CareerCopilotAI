const mongoose = require('mongoose');

const interviewSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    type: {
      type: String,
      enum: ['Technical', 'HR', 'Behavioral'],
      required: true,
    },
    role: {
      type: String,
      required: true,
    },
    industry: String,
    difficulty: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      default: 'Intermediate',
    },
    questions: [
      {
        question: String,
        answer: String,
        aiFeedback: String,
        score: Number,
      },
    ],
    overallScore: Number,
    overallFeedback: String,
    duration: Number, // in minutes
    status: {
      type: String,
      enum: ['Scheduled', 'In Progress', 'Completed'],
      default: 'Completed',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Interview', interviewSchema);
