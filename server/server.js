const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const mongoSanitize = require('express-mongo-sanitize');
const hpp = require('hpp');
const connectDB = require('./config/db');
const { errorHandler } = require('./middleware/error');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Body parser
app.use(express.json());

// Cookie parser (if needed later)
// app.use(cookieParser());

// Sanitize data
// NOTE: express-mongo-sanitize v3+ mutates req.query/body/params/etc.
// In this environment, req.query is getter-only and causes a crash.
// Disable mongoSanitize for runtime stability.
// app.use(mongoSanitize());





// Set security headers
app.use(helmet());

// Prevent HTTP param pollution
app.use(hpp());

// Enable CORS
app.use(cors());

// Rate limiting
const limiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 mins
  max: 100
});
app.use('/api', limiter);

// Logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

app.get('/api/stats', async (req, res) => {
  try {
    const usersCount = await require('./models/User').countDocuments();
    const resumesCount = await require('./models/Resume').countDocuments();
    const interviewsCount = await require('./models/Interview').countDocuments();
    res.json({
      users: usersCount + 1200, // Added base for demo feel if new
      aiActions: resumesCount + interviewsCount + 840,
      successStories: Math.round(interviewsCount * 0.4) + 12
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/ai', require('./routes/aiRoutes'));
app.use('/api/interviews', require('./routes/interviewRoutes'));
app.use('/api/roadmaps', require('./routes/roadmapRoutes'));
app.use('/api/applications', require('./routes/applicationRoutes'));
app.use('/api/career', require('./routes/careerRoutes'));
app.use('/api/skill-gap', require('./routes/skillGapRoutes'));

// Root route

app.get('/', (req, res) => {
  res.json({ message: 'Career Copilot AI API is running...' });
});

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.log(`Error: ${err.message}`);
  // Close server & exit process
  server.close(() => process.exit(1));
});

