const asyncHandler = require('express-async-handler');
const OpenAI = require('openai');
const SkillGap = require('../models/SkillGap');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// @desc    Analyze skill gap for a target role
// @route   POST /api/skill-gap
// @access  Private
const analyzeSkillGap = asyncHandler(async (req, res) => {
  const { targetRole, currentSkills } = req.body;

  if (!targetRole) {
    res.status(400);
    throw new Error('Please add a target role');
  }

  try {
    const prompt = `As an expert technical recruiter and career coach, analyze the skill gap for a candidate wanting to become a ${targetRole}.
    Current Skills: ${currentSkills ? currentSkills.join(', ') : 'None'}.
    
    Provide:
    1. A list of missing essential skills with importance level (High, Medium, Low) and suggested learning resources.
    2. A list of specific recommendations to bridge the gap.
    3. An overall match percentage (0-100) based on market requirements.
    
    Return the result in strictly JSON format with keys: missingSkills (array of {name, importance, learningResources}), recommendations (array of strings), and matchPercentage (number).`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: "json_object" }
    });

    const analysis = JSON.parse(response.choices[0].message.content);

    const skillGap = await SkillGap.create({
      user: req.user._id,
      targetRole,
      currentSkills: currentSkills || [],
      missingSkills: analysis.missingSkills,
      recommendations: analysis.recommendations,
      matchPercentage: analysis.matchPercentage,
    });

    res.status(201).json(skillGap);
  } catch (error) {
    console.error(error);
    res.status(500);
    throw new Error('AI Skill Gap Analysis failed');
  }
});

// @desc    Get user skill gap analyses
// @route   GET /api/skill-gap
// @access  Private
const getSkillGaps = asyncHandler(async (req, res) => {
  const skillGaps = await SkillGap.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(skillGaps);
});

module.exports = {
  analyzeSkillGap,
  getSkillGaps,
};
