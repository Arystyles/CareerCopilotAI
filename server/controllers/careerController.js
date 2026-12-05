const asyncHandler = require('express-async-handler');
const CareerScore = require('../models/CareerScore');
const Resume = require('../models/Resume');
const Interview = require('../models/Interview');
const Application = require('../models/Application');

// @desc    Get career analytics
// @route   GET /api/career/analytics
// @access  Private
const getAnalytics = asyncHandler(async (req, res) => {
  const resumes = await Resume.find({ user: req.user._id });
  const interviews = await Interview.find({ user: req.user._id });
  const applications = await Application.find({ user: req.user._id });

  // Calculate scores
  const avgResumeScore = resumes.length > 0 
    ? resumes.reduce((acc, r) => acc + (r.aiAnalysis?.score || 0), 0) / resumes.length 
    : 0;
  
  const avgInterviewScore = interviews.length > 0
    ? interviews.reduce((acc, i) => acc + (i.overallScore || 0), 0) / interviews.length
    : 0;

  // Generate historical data (last 7 days)
  const last7Days = [...Array(7)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d.toISOString().split('T')[0];
  });

  const history = last7Days.map(date => {
    const dayResumes = resumes.filter(r => r.createdAt.toISOString().split('T')[0] === date);
    const dayInterviews = interviews.filter(i => i.createdAt.toISOString().split('T')[0] === date);
    
    let dayScore = 0;
    let count = 0;
    
    if (dayResumes.length > 0) {
      dayScore += dayResumes.reduce((acc, r) => acc + (r.aiAnalysis?.score || 0), 0) / dayResumes.length;
      count++;
    }
    if (dayInterviews.length > 0) {
      dayScore += dayInterviews.reduce((acc, i) => acc + (i.overallScore || 0), 0) / dayInterviews.length;
      count++;
    }

    return {
      date,
      name: new Date(date).toLocaleDateString(undefined, { weekday: 'short' }),
      score: count > 0 ? Math.round(dayScore / count) : 0
    };
  });

  const stats = {
    resumeScore: Math.round(avgResumeScore),
    interviewScore: Math.round(avgInterviewScore),
    applicationsCount: applications.length,
    history,
    recentActivity: [
      ...resumes.map(r => ({ type: 'Resume', title: r.title, date: r.createdAt })),
      ...interviews.map(i => ({ type: 'Interview', title: `${i.type} - ${i.role}`, date: i.createdAt })),
      ...applications.map(a => ({ type: 'Application', title: `${a.position} at ${a.company}`, date: a.createdAt }))
    ].sort((a, b) => b.date - a.date).slice(0, 5)
  };

  res.json(stats);
});

module.exports = {
  getAnalytics
};

