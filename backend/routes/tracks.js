const express = require('express');
const router = express.Router();
const { getAllTracks, getTrackById, searchTracks, getRandomTrack, getAllGenres } = require('../database/mockData');

// Pobierz wszystkie utwory
router.get('/', (req, res) => {
  const tracks = getAllTracks();
  res.json(tracks);
});

// Pobierz wszystkie gatunki
router.get('/genres', (req, res) => {
  const genres = getAllGenres();
  res.json(genres);
});

// Wyszukaj utwory
router.get('/search', (req, res) => {
  const query = req.query.q || '';
  
  if (query.length < 2) {
    return res.status(400).json({ error: 'Query must be at least 2 characters' });
  }
  
  const results = searchTracks(query);
  res.json(results);
});

// Losowy utwór
router.get('/random', (req, res) => {
  const preferences = {
    energy: req.query.energy || null,
    tempo: req.query.tempo || null,
    mood: req.query.mood || null,
    genre: req.query.genre || null
  };
  
  const track = getRandomTrack(preferences);
  res.json(track);
});

// Pobierz utwór po ID
router.get('/:id', (req, res) => {
  const track = getTrackById(req.params.id);
  
  if (!track) {
    return res.status(404).json({ error: 'Track not found' });
  }
  
  res.json(track);
});

module.exports = router;