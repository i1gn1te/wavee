const express = require('express');
const router = express.Router();
const { reviewQueries } = require('../database/db');
const { getTrackById } = require('../database/mockData');

// Middleware - wymaga zalogowania
function requireAuth(req, res, next) {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  next();
}

// Pobierz recenzje zalogowanego użytkownika
router.get('/my', requireAuth, (req, res) => {
  const reviews = reviewQueries.getUserReviews(req.session.userId);
  
  // Dodaj dane o utworach
  const reviewsWithTracks = reviews.map(review => {
    const track = getTrackById(review.track_id);
    return {
      ...review,
      track: track || null
    };
  });
  
  res.json(reviewsWithTracks);
});

// Pobierz statystyki użytkownika
router.get('/stats', requireAuth, (req, res) => {
  const count = reviewQueries.countByUser(req.session.userId);
  const avgRating = reviewQueries.getAverageRatingByUser(req.session.userId);
  
  res.json({
    total_reviews: count.count,
    average_rating: avgRating.average ? Math.round(avgRating.average * 10) / 10 : null
  });
});

// Pobierz recenzje dla konkretnego utworu
router.get('/track/:trackId', (req, res) => {
  const reviews = reviewQueries.getTrackReviews(req.params.trackId);
  res.json(reviews);
});

// Dodaj recenzję
router.post('/', requireAuth, (req, res) => {
  const { track_id, rating, comment } = req.body;
  
  console.log('Create review request:', { track_id, rating, comment, userId: req.session.userId });
  
  if (!track_id || !rating) {
    console.log('Missing track_id or rating');
    return res.status(400).json({ error: 'Track ID and rating are required' });
  }
  
  if (rating < 1 || rating > 5) {
    console.log('Invalid rating:', rating);
    return res.status(400).json({ error: 'Rating must be between 1 and 5' });
  }
  
  // Sprawdź czy utwór istnieje
  const track = getTrackById(track_id);
  if (!track) {
    console.log('Track not found:', track_id);
    return res.status(404).json({ error: 'Track not found' });
  }
  
  // Sprawdź czy już istnieje recenzja
  const existing = reviewQueries.findUserReviewForTrack(req.session.userId, track_id);
  if (existing) {
    console.log('Review already exists:', existing);
    return res.status(400).json({ error: 'You already reviewed this track' });
  }
  
  try {
    const reviewId = reviewQueries.create({
      user_id: req.session.userId,
      track_id,
      rating,
      comment
    });
    
    console.log('Review created successfully:', reviewId);
    res.status(201).json({
      message: 'Review created',
      review_id: reviewId
    });
  } catch (error) {
    console.error('Create review error:', error);
    res.status(500).json({ error: 'Failed to create review' });
  }
});

// Zaktualizuj recenzję
router.put('/:id', requireAuth, (req, res) => {
  const { rating, comment } = req.body;
  
  if (!rating || rating < 1 || rating > 5) {
    return res.status(400).json({ error: 'Rating must be between 1 and 5' });
  }
  
  try {
    const result = reviewQueries.update(req.params.id, req.session.userId, rating, comment);
    
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Review not found' });
    }
    
    res.json({ message: 'Review updated' });
  } catch (error) {
    console.error('Update review error:', error);
    res.status(500).json({ error: 'Failed to update review' });
  }
});

// Usuń recenzję
router.delete('/:id', requireAuth, (req, res) => {
  try {
    const result = reviewQueries.delete(req.params.id, req.session.userId);
    
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Review not found' });
    }
    
    res.json({ message: 'Review deleted' });
  } catch (error) {
    console.error('Delete review error:', error);
    res.status(500).json({ error: 'Failed to delete review' });
  }
});

module.exports = router;