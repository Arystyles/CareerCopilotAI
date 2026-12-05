const asyncHandler = require('express-async-handler');
const OpenAI = require('openai');
const Resume = require('../models/Resume');


const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// @desc    Generate AI suggestions for resume
// @route   POST /api/ai/resume-suggest
// @access  Private
const generateResumeSuggestions = asyncHandler(async (req, res) => {
  const { currentData, field } = req.body;

  try {
    const prompt = `As a professional career coach and expert resume writer, provide ${field} suggestions for a resume based on this data: ${JSON.stringify(currentData)}. Return only the suggested text.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 500,
    });

    res.json({ suggestion: response.choices[0].message.content });
  } catch (error) {
    console.error(error);
    res.status(500);
    throw new Error('AI Generation failed');
  }
});


// @desc    Analyze resume with AI
// @route   POST /api/ai/resume-analyze
// @access  Private
const analyzeResume = asyncHandler(async (req, res) => {
  const { resumeContent } = req.body;

  if (!resumeContent) {
    res.status(400);
    throw new Error('Please provide resume content');
  }

  try {
    const prompt = `As an elite technical recruiter and ATS (Applicant Tracking System) expert, analyze this resume content.
    Provide:
    1. An ATS Score (0-100).
    2. Detailed feedback on formatting, content, and impact.
    3. Specific suggestions for improvement.
    4. A list of missing high-impact keywords for industry standards.
    5. A list of identified skills.
    
    Resume Content: ${JSON.stringify(resumeContent)}
    
    Return the result in strictly JSON format with keys: atsScore (number), feedback (string), suggestions (array), missingKeywords (array), identifiedSkills (array).`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: "json_object" }
    });

    const analysis = JSON.parse(response.choices[0].message.content);

    // Save to database
    const resume = await Resume.create({
      user: req.user._id,
      title: 'AI Analysis - ' + new Date().toLocaleDateString(),
      content: resumeContent,
      aiAnalysis: {
        score: analysis.atsScore,
        atsScore: analysis.atsScore,
        feedback: analysis.feedback,
        suggestions: analysis.suggestions,
        missingKeywords: analysis.missingKeywords,
        identifiedSkills: analysis.identifiedSkills
      }
    });

    res.json({ ...analysis, _id: resume._id });
  } catch (error) {
    console.error(error);
    res.status(500);
    throw new Error('AI Analysis failed');
  }
});


// @desc    Career Chat Assistant
// @route   POST /api/ai/chat
// @access  Private
const careerChat = asyncHandler(async (req, res) => {
  const { messages } = req.body;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { 
          role: 'system', 
          content: 'You are Career Copilot, an elite career assistant. Provide expert advice on resumes, interviews, roadmaps, and job hunting. Be professional, encouraging, and highly practical.' 
        },
        ...messages
      ],
    });

    res.json({ message: response.choices[0].message });
  } catch (error) {
    console.error(error);
    res.status(500);
    throw new Error('Chat assistant failed');
  }
});


module.exports = {
  generateResumeSuggestions,
  analyzeResume,
  careerChat,
};
