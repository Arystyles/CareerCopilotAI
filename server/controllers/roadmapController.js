const asyncHandler = require('express-async-handler');
const OpenAI = require('openai');
const Roadmap = require('../models/Roadmap');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// @desc    Generate a career roadmap
// @route   POST /api/roadmaps
// @access  Private
const generateRoadmap = asyncHandler(async (req, res) => {
  const { targetRole, currentSkills } = req.body;

  if (!targetRole) {
    res.status(400);
    throw new Error('Please provide a target role');
  }

  try {
    const prompt = `As an elite career strategist, create a comprehensive career roadmap for a user who wants to become a ${targetRole}. 
    Current Skills: ${currentSkills ? currentSkills.join(', ') : 'None'}.
    
    Provide:
    1. 5-7 strategic steps, each with a title, detailed description, estimated duration, and 3 specific high-quality resources (links or names).
    2. A weekly learning plan for the first 4 weeks.
    3. 3 real-world portfolio projects they should build to stand out.
    4. Essential tech stack suggestions.
    
    Return the result in strictly JSON format with keys: steps (array of {title, description, duration, resources}), weeklyPlan (array of {week, focus, tasks}), projects (array of {title, description, techStack}), techStack (array of strings), and totalEstimatedTime (string).`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: "json_object" }
    });

    const data = JSON.parse(response.choices[0].message.content);

    const roadmap = await Roadmap.create({
      user: req.user._id,
      targetRole,
      currentSkills: currentSkills || [],
      steps: data.steps,
      projects: data.projects,
      weeklyPlan: data.weeklyPlan,
      techStack: data.techStack,
      estimatedTime: data.totalEstimatedTime
    });

    res.status(201).json(roadmap);
  } catch (error) {
    console.error(error);
    res.status(500);
    throw new Error('Failed to generate roadmap');
  }
});


// @desc    Get user roadmaps
// @route   GET /api/roadmaps
// @access  Private
const getRoadmaps = async (req, res) => {
  try {
    const roadmaps = await Roadmap.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(roadmaps);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch roadmaps' });
  }
};

// @desc    Update roadmap step status
// @route   PUT /api/roadmaps/:id/step/:stepIndex
// @access  Private
const updateStepStatus = async (req, res) => {
  const { status } = req.body;

  try {
    const roadmap = await Roadmap.findById(req.params.id);

    if (!roadmap) {
      return res.status(404).json({ message: 'Roadmap not found' });
    }

    roadmap.steps[req.params.stepIndex].status = status;
    await roadmap.save();

    res.json(roadmap);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to update step status' });
  }
};

module.exports = {
  generateRoadmap,
  getRoadmaps,
  updateStepStatus
};
