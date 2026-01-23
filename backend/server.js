const express = require('express');
const cors = require('cors');
const session = require('express-session');
const { getDatabase } = require('./database/db');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Inicjalizuj bazę od razu po starcie
const db = getDatabase();

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

// Session
app.use(session({
  secret: process.env.SESSION_SECRET || 'wavee-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { 
    maxAge: 24 * 60 * 60 * 1000,
    httpOnly: true,
    sameSite: 'lax',
    secure: false
  }
}));

app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Wavee backend is running!'
  });
});

const authRoutes = require('./routes/auth');
const tracksRoutes = require('./routes/tracks');
const reviewsRoutes = require('./routes/reviews');

app.use('/api/auth', authRoutes);
app.use('/api/tracks', tracksRoutes);
app.use('/api/reviews', reviewsRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Wavee backend running on http://localhost:${PORT}`);
});