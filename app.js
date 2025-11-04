// Simple Express app demonstrating logging middleware and bearer-token auth middleware
require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const logger = require('./middleware/logger');
const bearerAuth = require('./middleware/auth');

const app = express();
app.use(express.json());

// Use morgan (HTTP request logger) and our custom logger
app.use(morgan('combined'));
app.use(logger);

// Public route
app.get('/', (req, res) => {
  res.json({ message: 'Hello — public route' });
});

// Protected route (requires Authorization: Bearer <token>)
app.get('/protected', bearerAuth, (req, res) => {
  // bearerAuth attaches req.user if valid
  res.json({ message: 'Protected resource', user: req.user });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
