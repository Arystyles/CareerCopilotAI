const mongoose = require('mongoose');

const resumeSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    title: {
      type: String,
      required: true,
    },
    content: {
      type: mongoose.Schema.Types.Mixed, // Supporting both structured object and raw text
    },
    aiAnalysis: {
      score: Number,
      atsScore: Number,
      feedback: String,
      suggestions: [String],
      missingKeywords: [String],
      identifiedSkills: [String],
    },
    template: {
      type: String,
      default: 'modern',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Resume', resumeSchema);

