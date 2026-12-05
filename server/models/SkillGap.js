const mongoose = require('mongoose');

const skillGapSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    targetRole: {
      type: String,
      required: [true, 'Please add a target role'],
    },
    currentSkills: [String],
    missingSkills: [
      {
        name: String,
        importance: String,
        learningResources: [String],
      }
    ],
    recommendations: [String],
    matchPercentage: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('SkillGap', skillGapSchema);
