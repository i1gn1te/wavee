const express = require('express');
const router = express.Router();
const { 
  getAllTracks, 
  getTrackById, 
  searchTracks, 
  getRandomTrack, 
  getAllGenres 
} = require('../database/mockData');

// Wszystkie utwory
router.get('/', (req, res) => {
  try {
    const tracks = getAllTracks();
    res.json(tracks);
  } catch (error) {
    console.error('Get all tracks error:', error);
    res.status(500).json({ error: 'Failed to get tracks' });
  }
});

// Wszystkie gatunki
router.get('/genres', (req, res) => {
  try {
    const genres = getAllGenres();
    res.json(genres);
  } catch (error) {
    console.error('Get genres error:', error);
    res.status(500).json({ error: 'Failed to get genres' });
  }
});

// Szukaj utworów
router.get('/search', (req, res) => {
  const query = req.query.q || '';
  
  if (query.length < 2) {
    return res.status(400).json({ error: 'Query must be at least 2 characters' });
  }
  
  try {
    const results = searchTracks(query);
    res.json(results);
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ error: 'Search failed' });
  }
});

// Losowy utwór
router.get('/random', (req, res) => {
  const preferences = {
    energy: req.query.energy || null,
    tempo: req.query.tempo || null,
    mood: req.query.mood || null,
    genre: req.query.genre || null
  };
  
  try {
    const track = getRandomTrack(preferences);
    res.json(track);
  } catch (error) {
    console.error('Random track error:', error);
    res.status(500).json({ error: 'Failed to get random track' });
  }
});

// Jeden utwór po ID
router.get('/:id', (req, res) => {
  try {
    const track = getTrackById(req.params.id);
    
    if (!track) {
      return res.status(404).json({ error: 'Track not found' });
    }
    
    res.json(track);
  } catch (error) {
    console.error('Get track error:', error);
    res.status(500).json({ error: 'Failed to get track' });
  }
});

module.exports = router;