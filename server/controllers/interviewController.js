const asyncHandler = require('express-async-handler');
const OpenAI = require('openai');
const Interview = require('../models/Interview');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// @desc    Start an interview (Generate questions)
// @route   POST /api/interviews
// @access  Private
const startInterview = asyncHandler(async (req, res) => {
  const { type, role, industry, difficulty } = req.body;

  if (!role || !type) {
    res.status(400);
    throw new Error('Please provide role and interview type');
  }

  try {
    const prompt = `Act as an elite hiring manager for a top tech company. Generate 5 highly challenging and relevant interview questions for a ${type} interview for a ${role} position in the ${industry} industry at ${difficulty} difficulty.
    Return the questions as a strictly JSON object with a "questions" array containing 5 strings.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: "json_object" }
    });

    const data = JSON.parse(response.choices[0].message.content);
    const questionStrings = data.questions || [];

    const interview = await Interview.create({
      user: req.user._id,
      type,
      role,
      industry,
      difficulty,
      questions: questionStrings.map(q => ({ question: q })),
      status: 'In Progress'
    });

    res.status(201).json(interview);
  } catch (error) {
    console.error(error);
    res.status(500);
    throw new Error('Failed to start interview');
  }
});

// @desc    Submit interview answer and get AI feedback
// @route   PUT /api/interviews/:id/answer
// @access  Private
const submitAnswer = asyncHandler(async (req, res) => {
  const { questionIndex, answer } = req.body;

  try {
    const interview = await Interview.findById(req.params.id);

    if (!interview) {
      res.status(404);
      throw new Error('Interview not found');
    }

    const questionText = interview.questions[questionIndex].question;

    const prompt = `As an elite hiring manager, evaluate this candidate's answer.
    Question: "${questionText}"
    Candidate Answer: "${answer}"
    
    Provide:
    1. Constructive feedback highlighting strengths and weaknesses.
    2. A suggested "perfect" answer for this question.
    3. A score out of 100 based on accuracy, professionalism, and depth.
    
    Return as strictly JSON: { "feedback": "...", "perfectAnswer": "...", "score": 85 }`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: "json_object" }
    });

    const evaluation = JSON.parse(response.choices[0].message.content);

    interview.questions[questionIndex].answer = answer;
    interview.questions[questionIndex].aiFeedback = evaluation.feedback;
    interview.questions[questionIndex].score = evaluation.score;
    // We can add perfectAnswer to the model if we want, but for now we'll just return it in the response or save if model allows.
    // interview.questions[questionIndex].perfectAnswer = evaluation.perfectAnswer; 

    await interview.save();

    res.json({ ...interview.toObject(), currentEvaluation: evaluation });
  } catch (error) {
    console.error(error);
    res.status(500);
    throw new Error('Failed to submit answer');
  }
});

// @desc    Complete interview and get overall feedback
// @route   PUT /api/interviews/:id/complete
// @access  Private
const completeInterview = asyncHandler(async (req, res) => {
  try {
    const interview = await Interview.findById(req.params.id);

    if (!interview) {
      res.status(404);
      throw new Error('Interview not found');
    }

    const totalScore = interview.questions.reduce((acc, q) => acc + (q.score || 0), 0);
    const avgScore = totalScore / interview.questions.length;

    const prompt = `Based on the full transcript of this interview: ${JSON.stringify(interview.questions)}, provide a comprehensive executive summary of the candidate's performance.
    Include:
    1. Overall Strengths.
    2. Top 3 Areas for Improvement.
    3. Final "Hire/No Hire" recommendation with justification.
    
    Return as strictly JSON: { "overallFeedback": "...", "strengths": [], "improvements": [], "recommendation": "..." }`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: "json_object" }
    });

    const data = JSON.parse(response.choices[0].message.content);

    interview.overallScore = avgScore;
    interview.overallFeedback = data.overallFeedback;
    interview.status = 'Completed';

    await interview.save();

    res.json({ ...interview.toObject(), finalAnalysis: data });
  } catch (error) {
    console.error(error);
    res.status(500);
    throw new Error('Failed to complete interview');
  }
});

// @desc    Get user interviews
// @route   GET /api/interviews
// @access  Private
const getInterviews = asyncHandler(async (req, res) => {
  const interviews = await Interview.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(interviews);
});

module.exports = {
  startInterview,
  submitAnswer,
  completeInterview,
  getInterviews
};

