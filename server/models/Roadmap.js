const mongoose = require('mongoose');

const roadmapSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    targetRole: {
      type: String,
      required: true,
    },
    currentSkills: [String],
    targetSkills: [String],
    steps: [
      {
        title: String,
        description: String,
        duration: String,
        resources: [String],
        status: {
          type: String,
          enum: ['Pending', 'In Progress', 'Completed'],
          default: 'Pending',
        },
      },
    ],
    weeklyPlan: [
      {
        week: String,
        focus: String,
        tasks: [String]
      }
    ],
    projects: [
      {
        title: String,
        description: String,
        techStack: [String],
      },
    ],
    techStack: [String],
    estimatedTime: String,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Roadmap', roadmapSchema);
